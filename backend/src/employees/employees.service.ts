import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import type {
  CreateEmployeeDto,
  FindEmployeesQueryDto,
  UpdateEmployeeDto,
} from './employees.dto.js';

const employeeSelect = `
  SELECT
    e.id,
    e.employee_code,
    e.device_user_id,
    e.name,
    e.email,
    e.phone,
    e.department_id,
    d.name AS department_name,
    e.designation,
    e.manager_id,
    m.name AS manager_name,
    e.role,
    e.shift_id,
    e.joining_date,
    e.status,
    e.deleted_at,
    e.created_at,
    e.updated_at
  FROM employees e
  JOIN departments d ON d.id = e.department_id
  LEFT JOIN employees m ON m.id = e.manager_id
`;

const updateFields: (keyof UpdateEmployeeDto)[] = [
  'employee_code',
  'device_user_id',
  'name',
  'email',
  'phone',
  'department_id',
  'designation',
  'manager_id',
  'role',
  'joining_date',
  'status',
];

@Injectable()
export class EmployeesService {
  constructor(private readonly database: DatabaseService) {}

  async findAll(query: FindEmployeesQueryDto) {
    const conditions = ['e.deleted_at IS NULL'];
    const values: unknown[] = [];

    if (query.search) {
      values.push(`${query.search.toLowerCase()}%`);
      const parameter = `$${values.length}`;
      conditions.push(
        `(LOWER(e.employee_code) LIKE ${parameter}
          OR LOWER(e.name) LIKE ${parameter}
          OR LOWER(e.email) LIKE ${parameter})`,
      );
    }

    if (query.department_id !== undefined) {
      values.push(query.department_id);
      conditions.push(`e.department_id = $${values.length}`);
    }

    if (query.status !== undefined) {
      values.push(query.status);
      conditions.push(`e.status = $${values.length}`);
    }

    const whereClause = `WHERE ${conditions.join(' AND ')}`;
    const countResult = await this.database.query(
      `SELECT COUNT(*) AS total
       FROM employees e
       ${whereClause}`,
      values,
    );
    const total = Number(countResult.rows[0]?.total ?? 0);
    const offset = (query.page - 1) * query.limit;
    const pageValues = [...values, query.limit, offset];
    const result = await this.database.query(
      `${employeeSelect}
       ${whereClause}
       ORDER BY e.name ASC, e.id ASC
       LIMIT $${pageValues.length - 1}
       OFFSET $${pageValues.length}`,
      pageValues,
    );

    return {
      data: result.rows,
      meta: {
        total,
        page: query.page,
        limit: query.limit,
        total_pages: Math.ceil(total / query.limit),
      },
    };
  }

  async findOne(id: number) {
    const result = await this.database.query(
      `${employeeSelect}
       WHERE e.id = $1 AND e.deleted_at IS NULL`,
      [id],
    );

    if (result.rows.length === 0) {
      throw new NotFoundException('Employee not found');
    }

    return result.rows[0];
  }

  async create(data: CreateEmployeeDto) {
    await this.ensureActiveDepartment(data.department_id);

    if (data.manager_id !== undefined && data.manager_id !== null) {
      await this.ensureActiveManager(data.manager_id);
    }

    try {
      const result = await this.database.query(
        `INSERT INTO employees (
           employee_code,
           device_user_id,
           name,
           email,
           phone,
           department_id,
           designation,
           manager_id,
           role,
           joining_date,
           status
         )
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
         RETURNING id`,
        [
          data.employee_code,
          data.device_user_id ?? null,
          data.name,
          data.email,
          data.phone ?? null,
          data.department_id,
          data.designation ?? null,
          data.manager_id ?? null,
          data.role ?? 'employee',
          data.joining_date,
          data.status ?? 'active',
        ],
      );

      return this.findOne(result.rows[0].id);
    } catch (error) {
      if (isPostgresUniqueViolation(error)) {
        throw new ConflictException(
          'Employee code, email, or device user ID is already in use',
        );
      }

      throw error;
    }
  }

  async update(id: number, data: UpdateEmployeeDto) {
    const values: unknown[] = [];
    const assignments: string[] = [];

    for (const field of updateFields) {
      const value = data[field];
      if (value !== undefined) {
        values.push(value);
        assignments.push(`${field} = $${values.length}`);
      }
    }

    if (assignments.length === 0) {
      throw new BadRequestException(
        'At least one employee field must be provided',
      );
    }

    await this.findOne(id);

    if (data.department_id !== undefined) {
      await this.ensureActiveDepartment(data.department_id);
    }

    if (data.manager_id !== undefined && data.manager_id !== null) {
      await this.ensureActiveManager(data.manager_id, id);
    }

    values.push(id);

    try {
      const result = await this.database.query(
        `UPDATE employees
         SET ${assignments.join(', ')},
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $${values.length} AND deleted_at IS NULL
         RETURNING id`,
        values,
      );

      if (result.rows.length === 0) {
        throw new NotFoundException('Employee not found');
      }

      return this.findOne(id);
    } catch (error) {
      if (isPostgresUniqueViolation(error)) {
        throw new ConflictException(
          'Employee code, email, or device user ID is already in use',
        );
      }

      throw error;
    }
  }

  async remove(id: number) {
    const result = await this.database.query(
      `UPDATE employees
       SET status = 'inactive',
           deleted_at = CURRENT_TIMESTAMP,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $1 AND deleted_at IS NULL
       RETURNING id, employee_code, name, status, deleted_at`,
      [id],
    );

    if (result.rows.length === 0) {
      throw new NotFoundException('Employee not found');
    }

    return {
      message: 'Employee archived successfully',
      employee: result.rows[0],
    };
  }

  private async ensureActiveDepartment(id: number) {
    const result = await this.database.query(
      'SELECT id FROM departments WHERE id = $1 AND is_active = TRUE',
      [id],
    );

    if (result.rows.length === 0) {
      throw new NotFoundException('Active department not found');
    }
  }

  private async ensureActiveManager(id: number, employeeId?: number) {
    if (id === employeeId) {
      throw new BadRequestException('An employee cannot be their own manager');
    }

    const result = await this.database.query(
      `SELECT id
       FROM employees
       WHERE id = $1
         AND role = 'manager'
         AND status = 'active'
         AND deleted_at IS NULL`,
      [id],
    );

    if (result.rows.length === 0) {
      throw new NotFoundException('Active manager not found');
    }
  }
}

function isPostgresUniqueViolation(error: unknown): error is { code: '23505' } {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === '23505'
  );
}

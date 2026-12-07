import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import type {
  CreateDepartmentDto,
  UpdateDepartmentDto,
} from './departments.dto.js';

@Injectable()
export class DepartmentsService {
  constructor(private readonly database: DatabaseService) {}

  // Get all departments
  async findAll() {
    const result = await this.database.query(
      'SELECT * FROM departments ORDER BY id ASC',
    );

    return result.rows;
  }

  // Get one department
  async findOne(id: number) {
    const result = await this.database.query(
      'SELECT * FROM departments WHERE id = $1',
      [id],
    );

    if (result.rows.length === 0) {
      throw new NotFoundException('Department not found');
    }

    return result.rows[0];
  }

  // Create department
  async create(data: CreateDepartmentDto) {
    try {
      const result = await this.database.query(
        `INSERT INTO departments (name, description)
         VALUES ($1, $2)
         RETURNING *`,
        [data.name, data.description ?? null],
      );

      return result.rows[0];
    } catch (error) {
      if (isPostgresUniqueViolation(error)) {
        throw new ConflictException(
          'A department with this name already exists',
        );
      }

      throw error;
    }
  }

  // Update department
  async update(id: number, data: UpdateDepartmentDto) {
    if (data.name === undefined && data.description === undefined) {
      throw new BadRequestException(
        'At least one department field must be provided',
      );
    }

    await this.findOne(id);

    try {
      const result = await this.database.query(
        `UPDATE departments
         SET name = COALESCE($2, name),
             description = COALESCE($3, description),
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $1
         RETURNING *`,
        [id, data.name ?? null, data.description ?? null],
      );

      return result.rows[0];
    } catch (error) {
      if (isPostgresUniqueViolation(error)) {
        throw new ConflictException(
          'A department with this name already exists',
        );
      }

      throw error;
    }
  }

  // Soft-delete department
  async remove(id: number) {
    await this.findOne(id);

    const result = await this.database.query(
      `UPDATE departments
       SET is_active = FALSE,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING *`,
      [id],
    );

    return {
      message: 'Department deactivated successfully',
      department: result.rows[0],
    };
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

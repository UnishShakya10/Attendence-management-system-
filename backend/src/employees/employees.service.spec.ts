import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseService } from '../database/database.service.js';
import { EmployeesService } from './employees.service.js';

describe('EmployeesService', () => {
  let service: EmployeesService;
  const database = { query: vi.fn() };

  beforeEach(async () => {
    database.query.mockReset();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EmployeesService,
        { provide: DatabaseService, useValue: database },
      ],
    }).compile();

    service = module.get<EmployeesService>(EmployeesService);
  });

  it('returns paginated employee rows with search and filters', async () => {
    database.query
      .mockResolvedValueOnce({ rows: [{ total: '21' }] })
      .mockResolvedValueOnce({ rows: [{ id: 8, name: 'Asha Rai' }] });

    const result = await service.findAll({
      search: 'ash',
      department_id: 2,
      status: 'active',
      page: 2,
      limit: 10,
    });

    expect(database.query.mock.calls[0][1]).toEqual(['ash%', 2, 'active']);
    expect(database.query.mock.calls[1][1]).toEqual([
      'ash%',
      2,
      'active',
      10,
      10,
    ]);
    expect(result.meta).toEqual({
      total: 21,
      page: 2,
      limit: 10,
      total_pages: 3,
    });
    expect(result.data).toHaveLength(1);
  });

  it('creates an employee and returns only public fields', async () => {
    database.query
      .mockResolvedValueOnce({ rows: [{ id: 2 }] })
      .mockResolvedValueOnce({ rows: [{ id: 8 }] })
      .mockResolvedValueOnce({
        rows: [{ id: 8, name: 'Asha Rai', role: 'employee' }],
      });

    const employee = await service.create({
      employee_code: 'E-102',
      name: 'Asha Rai',
      email: 'asha@example.com',
      department_id: 2,
      joining_date: '2026-01-15',
    });

    expect(employee).not.toHaveProperty('password_hash');
    expect(database.query.mock.calls[1][1]).toContain('employee');
    expect(database.query.mock.calls[2][0]).not.toContain('password_hash');
  });

  it('maps duplicate employee identifiers to HTTP 409', async () => {
    database.query
      .mockResolvedValueOnce({ rows: [{ id: 2 }] })
      .mockRejectedValueOnce({ code: '23505' });

    await expect(
      service.create({
        employee_code: 'E-102',
        name: 'Asha Rai',
        email: 'asha@example.com',
        department_id: 2,
        joining_date: '2026-01-15',
      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('does not allow an update with no fields', async () => {
    await expect(service.update(8, {})).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(database.query).not.toHaveBeenCalled();
  });

  it('returns not found for a missing employee', async () => {
    database.query.mockResolvedValue({ rows: [] });

    await expect(service.findOne(404)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('soft-deletes an employee and marks the status inactive', async () => {
    database.query.mockResolvedValue({
      rows: [
        {
          id: 8,
          employee_code: 'E-102',
          name: 'Asha Rai',
          status: 'inactive',
        },
      ],
    });

    const result = await service.remove(8);

    expect(result.employee.status).toBe('inactive');
    expect(database.query.mock.calls[0][0]).toContain(
      'deleted_at = CURRENT_TIMESTAMP',
    );
  });
});

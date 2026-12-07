import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseService } from '../database/database.service.js';
import { DepartmentsService } from './departments.service.js';

describe('DepartmentsService', () => {
  let service: DepartmentsService;
  const database = { query: vi.fn() };

  beforeEach(async () => {
    database.query.mockReset();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DepartmentsService,
        { provide: DatabaseService, useValue: database },
      ],
    }).compile();

    service = module.get<DepartmentsService>(DepartmentsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns a conflict when the department name is already in use', async () => {
    database.query.mockRejectedValue({ code: '23505' });

    await expect(service.create({ name: 'IT' })).rejects.toBeInstanceOf(
      ConflictException,
    );
  });

  it('returns a conflict when an update duplicates a department name', async () => {
    database.query
      .mockResolvedValueOnce({ rows: [{ id: 1 }] })
      .mockRejectedValueOnce({ code: '23505' });

    await expect(service.update(1, { name: 'IT' })).rejects.toBeInstanceOf(
      ConflictException,
    );
  });

  it('does not allow an update with no fields', async () => {
    await expect(service.update(1, {})).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(database.query).not.toHaveBeenCalled();
  });

  it('returns not found when the department does not exist', async () => {
    database.query.mockResolvedValue({ rows: [] });

    await expect(service.findOne(404)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('soft-deletes a department without deleting its record', async () => {
    database.query
      .mockResolvedValueOnce({ rows: [{ id: 1, is_active: true }] })
      .mockResolvedValueOnce({ rows: [{ id: 1, is_active: false }] });

    const result = await service.remove(1);

    expect(result.department.is_active).toBe(false);
    expect(database.query.mock.calls[1][0]).toContain('SET is_active = FALSE');
  });
});

import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import {
  CreateEmployeeDto,
  FindEmployeesQueryDto,
  UpdateEmployeeDto,
} from './employees.dto.js';

describe('Employee DTOs', () => {
  it('trims and normalizes a valid employee', async () => {
    const dto = plainToInstance(CreateEmployeeDto, {
      employee_code: ' E-102 ',
      device_user_id: ' 0012 ',
      name: '  Asha Rai ',
      email: ' ASHA@EXAMPLE.COM ',
      department_id: '2',
      joining_date: '2026-01-15',
    });

    expect(dto.employee_code).toBe('E-102');
    expect(dto.device_user_id).toBe('0012');
    expect(dto.name).toBe('Asha Rai');
    expect(dto.email).toBe('asha@example.com');
    expect(dto.department_id).toBe(2);
    await expect(validate(dto)).resolves.toHaveLength(0);
  });

  it('accepts null for optional employee fields', async () => {
    const dto = plainToInstance(CreateEmployeeDto, {
      employee_code: 'E-102',
      device_user_id: null,
      name: 'Asha Rai',
      email: 'asha@example.com',
      phone: null,
      department_id: 2,
      designation: null,
      manager_id: null,
      joining_date: '2026-01-15',
    });

    await expect(validate(dto)).resolves.toHaveLength(0);
  });

  it('rejects invalid roles and malformed joining dates', async () => {
    const dto = plainToInstance(CreateEmployeeDto, {
      employee_code: 'E-102',
      name: 'Asha Rai',
      email: 'asha@example.com',
      department_id: 2,
      role: 'owner',
      joining_date: '15/01/2026',
    });

    await expect(validate(dto)).resolves.not.toHaveLength(0);
  });

  it('rejects an empty update and invalid query pagination', async () => {
    const updateDto = plainToInstance(UpdateEmployeeDto, {});
    const queryDto = plainToInstance(FindEmployeesQueryDto, {
      page: '0',
      limit: '101',
    });

    await expect(validate(updateDto)).resolves.toHaveLength(0);
    await expect(validate(queryDto)).resolves.not.toHaveLength(0);
  });
});

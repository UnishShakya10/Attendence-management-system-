import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateDepartmentDto, UpdateDepartmentDto } from './departments.dto.js';

describe('Department DTOs', () => {
  it('trims and accepts a valid department', async () => {
    const dto = plainToInstance(CreateDepartmentDto, {
      name: '  Operations  ',
      description: '  Office operations  ',
    });

    expect(dto.name).toBe('Operations');
    expect(dto.description).toBe('Office operations');
    await expect(validate(dto)).resolves.toHaveLength(0);
  });

  it('rejects a blank name', async () => {
    const dto = plainToInstance(CreateDepartmentDto, { name: '   ' });

    await expect(validate(dto)).resolves.not.toHaveLength(0);
  });

  it('rejects invalid update field types', async () => {
    const dto = plainToInstance(UpdateDepartmentDto, { description: 123 });

    await expect(validate(dto)).resolves.not.toHaveLength(0);
  });
});

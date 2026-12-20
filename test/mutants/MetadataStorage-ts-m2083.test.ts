import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('MetadataStorage inherited metadata groups filtering', () => {
  class Parent {
    @IsString()
    title: string;
  }

  class Child extends Parent {}

  it('should keep inherited ungrouped metadata when an empty groups array is given', () => {
    const child = new Child();
    (child as any).title = 123;

    const errors = validator.validateSync(child, { groups: [] });
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('title');
    expect(errors[0].constraints).toEqual({ isString: 'title must be a string' });
  });

  it('should keep inherited ungrouped metadata when no groups are given', () => {
    const child = new Child();
    (child as any).title = 123;

    const errors = validator.validateSync(child);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('title');
  });
});

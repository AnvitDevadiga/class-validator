import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('MetadataStorage inherited metadata group filtering', () => {
  it('should not apply inherited metadata whose groups do not match the requested groups', async () => {
    class Parent {
      @IsString({ groups: ['a'] })
      name: string;
    }

    class Child extends Parent {}

    const errors = await validator.validate(new Child(), { groups: ['b'], forbidUnknownValues: false });
    expect(errors.length).toBe(0);
  });

  it('should apply inherited metadata whose groups match the requested groups', async () => {
    class Parent {
      @IsString({ groups: ['a'] })
      name: string;
    }

    class Child extends Parent {}

    const errors = await validator.validate(new Child(), { groups: ['a'] });
    expect(errors.length).toBe(1);
    expect(errors[0].property).toBe('name');
  });
});

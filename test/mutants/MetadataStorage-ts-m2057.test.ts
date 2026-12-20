import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

describe('MetadataStorage', () => {
  it('should only apply inherited metadata that matches the requested groups', () => {
    class MyBaseClass {
      @IsString({ groups: ['admin'] })
      title: string;
    }

    class MySubClass extends MyBaseClass {
      name: string;
    }

    const validator = new Validator();
    const model = new MySubClass();
    model.title = 123 as any;

    expect(validator.validateSync(model, { groups: ['user'], forbidUnknownValues: false })).toHaveLength(0);
    const errors = validator.validateSync(model, { groups: ['admin'], forbidUnknownValues: false });
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toEqual('title');
  });
});

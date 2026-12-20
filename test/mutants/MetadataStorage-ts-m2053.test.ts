import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';
import { registerSchema } from '../../src/index';

describe('MetadataStorage', () => {
  it('should throw a TypeError when inherited metadata lookup meets a schema-keyed entry', () => {
    registerSchema({
      name: 'MutantSchema',
      properties: {
        title: [{ type: 'isString' }],
      },
    });

    class MyPayload {
      @IsString()
      name: string;
    }

    const validator = new Validator();
    const instance = new MyPayload();
    (instance as any).name = 123;

    expect(() => validator.validateSync(instance)).toThrow(TypeError);
    expect(() => validator.validateSync(instance)).toThrow("Right-hand side of 'instanceof' is not an object");
  });
});

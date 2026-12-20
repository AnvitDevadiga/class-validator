import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

describe('MetadataStorage', () => {
  it('should apply inherited metadata marked always even when its groups do not match the requested groups', () => {
    class ParentPayload {
      @IsString({ always: true, groups: ['a'] })
      name: string;
    }

    class ChildPayload extends ParentPayload {}

    const validator = new Validator();
    const instance = new ChildPayload();
    (instance as any).name = 123;

    expect(validator.validateSync(instance, { groups: ['b'], forbidUnknownValues: false })).toHaveLength(1);
    expect(validator.validateSync(instance, { groups: ['a'], forbidUnknownValues: false })).toHaveLength(1);
  });
});

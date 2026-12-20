import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

describe('MetadataStorage', () => {
  it('should not apply inherited grouped metadata when strictGroups is set and no groups are requested', () => {
    class ParentPayload {
      @IsString({ groups: ['a'] })
      name: string;
    }

    class ChildPayload extends ParentPayload {}

    const validator = new Validator();
    const instance = new ChildPayload();
    (instance as any).name = 123;

    expect(validator.validateSync(instance, { strictGroups: true, forbidUnknownValues: false })).toHaveLength(0);
    expect(validator.validateSync(instance, { forbidUnknownValues: false })).toHaveLength(1);
  });
});

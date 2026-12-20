import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

describe('MetadataStorage', () => {
  it('should apply inherited grouped metadata when an empty groups array is given', () => {
    class ParentPayload {
      @IsString({ groups: ['a'] })
      name: string;
    }

    class ChildPayload extends ParentPayload {}

    const validator = new Validator();
    const instance = new ChildPayload();
    (instance as any).name = 123;

    expect(validator.validateSync(instance, { groups: [], forbidUnknownValues: false })).toHaveLength(1);
  });
});

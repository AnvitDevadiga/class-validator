import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

describe('MetadataStorage', () => {
  it('should not apply inherited metadata whose groups do not intersect the given groups', () => {
    class ParentPayload {
      @IsString({ groups: ['a'] })
      name: string;
    }

    class ChildPayload extends ParentPayload {}

    const validator = new Validator();
    const instance = new ChildPayload();
    (instance as any).name = 123;

    expect(validator.validateSync(instance, { groups: ['b'], forbidUnknownValues: false })).toHaveLength(0);
    expect(validator.validateSync(instance, { groups: ['a'], forbidUnknownValues: false })).toHaveLength(1);
  });
});

import { IsString } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

describe('MetadataStorage', () => {
  it('should skip inherited grouped metadata with strictGroups and no groups, leaving the child unvalidated', () => {
    class ParentPayload {
      @IsString({ groups: ['a'] })
      name: string;
    }

    class ChildPayload extends ParentPayload {
      @IsString()
      title: string;
    }

    const validator = new Validator();
    const instance = new ChildPayload();
    (instance as any).name = 123;
    (instance as any).title = 'ok';

    const errors = validator.validateSync(instance, { strictGroups: true, forbidUnknownValues: false });

    expect(errors).toHaveLength(0);
  });
});

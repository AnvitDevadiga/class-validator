import { ValidatorConstraint } from '../../src/index';
import { getMetadataStorage } from '../../src/index';

describe('ValidatorConstraint name generation', () => {
  it('keeps the class name unchanged when no name option is given', () => {
    @ValidatorConstraint()
    class IsLongerThanConstraint {
      validate(): boolean {
        return true;
      }
    }

    const storage = getMetadataStorage() as any;
    const registered: any[] = [];
    const collect = (item: any): void => {
      if (Array.isArray(item)) item.forEach(collect);
      else if (item && typeof item === 'object' && 'target' in item && 'name' in item) registered.push(item);
    };
    const source = storage.constraintMetadatas;
    if (source instanceof Map) source.forEach((value: any) => collect(value));
    else collect(source);
    const constraint = registered.find((c: any) => c.target === IsLongerThanConstraint);

    expect(constraint.name).toBe('IsLongerThanConstraint');
  });
});

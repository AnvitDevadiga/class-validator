import { getMetadataStorage } from '../../src/index';
import { IsTaxId } from '../../src/decorator/string/is-tax-id';

class TaxIdSample {
  value: unknown;
}

describe('IsTaxId without validation arguments', () => {
  it('returns false for a non-string value when args is undefined', () => {
    IsTaxId()(TaxIdSample.prototype, 'value');
    const storage = getMetadataStorage() as any;
    const registered: any[] = [];
    const collect = (item: any): void => {
      if (Array.isArray(item)) item.forEach(collect);
      else if (item && typeof item === 'object' && 'target' in item && 'name' in item) registered.push(item);
    };
    const source = storage.constraintMetadatas;
    if (source instanceof Map) source.forEach((value: any) => collect(value));
    else collect(source);
    const constraint = registered.find((c: any) => c.name === 'isTaxId');
    const instance = new constraint.target();
    expect(instance.validate(123, undefined)).toBe(false);
  });
});

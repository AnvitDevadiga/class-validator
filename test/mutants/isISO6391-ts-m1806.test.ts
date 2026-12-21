import { Validator } from '../../src/validation/Validator';
import { IsISO6391 } from '../../src/decorator/string/isISO6391';

class MyClass {
  @IsISO6391()
  language: string;
}

describe('IsISO6391 decorator', () => {
  it('should build a non-empty default message naming the property', () => {
    const validator = new Validator();
    const model = new MyClass();
    model.language = 'english';
    const errors = validator.validateSync(model);
    expect(errors).toHaveLength(1);
    expect(errors[0].constraints).toEqual({
      isISO6391: 'language must be a valid ISO 639-1 language code',
    });
  });
});

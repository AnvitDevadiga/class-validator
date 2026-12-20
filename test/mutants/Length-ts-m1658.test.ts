import { Length } from '../../src/decorator/string/Length';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

class LengthMinOnlyTarget {
  @Length(undefined as unknown as number, undefined)
  prop: any;
}

describe('Length validator', () => {
  it('should build the message without reading the length when neither bound is set', async () => {
    const model = new LengthMinOnlyTarget();
    model.prop = null;
    const errors = await validator.validate(model);
    expect(errors.length).toEqual(1);
    expect(errors[0].constraints).toEqual({
      isLength: 'prop must be longer than or equal to undefined and shorter than or equal to undefined characters',
    });
  });
});

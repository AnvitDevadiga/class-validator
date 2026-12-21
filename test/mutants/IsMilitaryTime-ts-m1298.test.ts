import { IsMilitaryTime } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

class MyClass {
  @IsMilitaryTime()
  time: string;
}

describe('IsMilitaryTime default message', () => {
  it('should report the military time message for an invalid value', () => {
    const validator = new Validator();
    const object = new MyClass();
    object.time = '12:60';
    const errors = validator.validateSync(object);
    expect(errors.length).toBe(1);
    expect(errors[0].constraints).toEqual({
      isMilitaryTime: 'time must be a valid representation of military time in the format HH:MM',
    });
  });
});

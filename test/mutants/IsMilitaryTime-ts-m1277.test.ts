import { IsMilitaryTime } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

class MyClass {
  @IsMilitaryTime()
  time: string;
}

describe('IsMilitaryTime constraint name', () => {
  const validator = new Validator();

  it('should report the failure under the isMilitaryTime constraint key', () => {
    const model = new MyClass();
    model.time = '25:00';
    const errors = validator.validateSync(model);
    expect(errors).toHaveLength(1);
    expect(Object.keys(errors[0].constraints)).toEqual(['isMilitaryTime']);
  });

  it('should pass for a valid military time', () => {
    const model = new MyClass();
    model.time = '10:22';
    expect(validator.validateSync(model)).toHaveLength(0);
  });
});

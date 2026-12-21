import { IsMobilePhone } from '../../src/decorator/string/IsMobilePhone';
import { Validator } from '../../src/validation/Validator';

class IsMobilePhoneTarget {
  @IsMobilePhone('en-US')
  phone: string;
}

describe('IsMobilePhone constraint name', () => {
  const validator = new Validator();

  it('should report the failure under the isMobilePhone constraint key', () => {
    const target = new IsMobilePhoneTarget();
    target.phone = 'not a phone';
    const errors = validator.validateSync(target);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('phone');
    expect(Object.keys(errors[0].constraints ?? {})).toEqual(['isMobilePhone']);
  });

  it('should pass validation for a valid mobile phone number', () => {
    const target = new IsMobilePhoneTarget();
    target.phone = '+14155552671';
    expect(validator.validateSync(target)).toHaveLength(0);
  });
});

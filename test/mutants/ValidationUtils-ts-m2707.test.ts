import { ValidationUtils } from '../../src/validation/ValidationUtils';
import { ValidationArguments } from '../../src/validation/ValidationArguments';

describe('ValidationUtils.replaceMessageSpecialTokens', () => {
  const args: ValidationArguments = {
    targetName: 'TestClass',
    property: 'name',
    object: {},
    value: 'value',
    constraints: [],
  };

  it('should not replace $value when the message is missing even if the value is a string', () => {
    expect(() => ValidationUtils.replaceMessageSpecialTokens(null as unknown as string, args)).not.toThrow();
    expect(ValidationUtils.replaceMessageSpecialTokens(null as unknown as string, args)).toBeUndefined();
  });
});

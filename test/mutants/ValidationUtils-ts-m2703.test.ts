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

  it('should not throw and return undefined when the message is missing and the value is a string', () => {
    expect(() => ValidationUtils.replaceMessageSpecialTokens(42 as unknown as string, args)).not.toThrow();
    expect(ValidationUtils.replaceMessageSpecialTokens(42 as unknown as string, args)).toBeUndefined();
  });
});

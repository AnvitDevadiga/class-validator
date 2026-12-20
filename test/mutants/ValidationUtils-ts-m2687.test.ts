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

  it('should return the string message unchanged when it is a string', () => {
    expect(ValidationUtils.replaceMessageSpecialTokens('name is invalid', args)).toBe('name is invalid');
  });

  it('should return the result of a message function', () => {
    expect(ValidationUtils.replaceMessageSpecialTokens(() => 'from function', args)).toBe('from function');
  });

  it('should return undefined when the message is neither a string nor a function', () => {
    expect(ValidationUtils.replaceMessageSpecialTokens(42 as unknown as string, args)).toBeUndefined();
  });
});

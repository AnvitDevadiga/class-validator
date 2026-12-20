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

  it('should return undefined without throwing when the message is undefined and the target token is replaced only for a defined message', () => {
    const message = undefined as unknown as string;
    expect(() => ValidationUtils.replaceMessageSpecialTokens(message, args)).not.toThrow();
    expect(ValidationUtils.replaceMessageSpecialTokens(message, args)).toBeUndefined();
    expect(ValidationUtils.replaceMessageSpecialTokens('$target is bad', args)).toBe('TestClass is bad');
  });
});

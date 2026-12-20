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

  it('should return undefined without throwing when the message is undefined and the property token is replaced only for a defined message', () => {
    const message = undefined as unknown as string;
    expect(ValidationUtils.replaceMessageSpecialTokens(message, args)).toBeUndefined();
    expect(ValidationUtils.replaceMessageSpecialTokens('$property is bad', args)).toBe('name is bad');
  });
});

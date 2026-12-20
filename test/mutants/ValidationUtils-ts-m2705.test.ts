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

  it('should return undefined without throwing when a message function returns undefined and the value is a string', () => {
    const message = (): string => undefined as unknown as string;
    expect(ValidationUtils.replaceMessageSpecialTokens(message, args)).toBeUndefined();
  });
});

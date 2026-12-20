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

  it('should replace $value with a string, boolean or number value', () => {
    expect(ValidationUtils.replaceMessageSpecialTokens('$value is bad', args)).toBe('value is bad');
    expect(ValidationUtils.replaceMessageSpecialTokens('$value is bad', { ...args, value: 42 })).toBe('42 is bad');
  });

  it('should leave $value untouched when the value is undefined', () => {
    expect(ValidationUtils.replaceMessageSpecialTokens('$value is bad', { ...args, value: undefined })).toBe(
      '$value is bad'
    );
  });

  it('should leave $value untouched when the value is null', () => {
    expect(ValidationUtils.replaceMessageSpecialTokens('$value is bad', { ...args, value: null })).toBe(
      '$value is bad'
    );
  });
});

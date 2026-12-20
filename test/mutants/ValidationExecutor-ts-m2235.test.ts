import { Validator } from '../../src/validation/Validator';

describe('ValidationExecutor', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should not warn about missing metadata when enableDebugMessages is not set and validation metadata is missing', () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    const validator = new Validator();

    const errors = validator.validateSync({});

    expect(errors).toHaveLength(1);
    expect(errors[0].constraints).toEqual({
      unknownValue: 'an unknown value was passed to the validate function',
    });
    expect(warnSpy).not.toHaveBeenCalled();
  });
});

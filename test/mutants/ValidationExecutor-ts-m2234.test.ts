import { Validator } from '../../src/validation/Validator';

describe('ValidationExecutor', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should not warn about missing metadata when enableDebugMessages is not set', () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    const validator = new Validator();

    const errors = validator.validateSync({});

    expect(errors).toHaveLength(1);
    expect(errors[0].constraints).toEqual({
      unknownValue: 'an unknown value was passed to the validate function',
    });
    expect(warnSpy).not.toHaveBeenCalled();
  });

  it('should warn about missing metadata when enableDebugMessages is true', () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    const validator = new Validator();

    const errors = validator.validateSync({}, { enableDebugMessages: true });

    expect(errors).toHaveLength(1);
    expect(warnSpy).toHaveBeenCalledTimes(1);
    expect(warnSpy.mock.calls[0][0]).toContain('No validation metadata found.');
  });
});

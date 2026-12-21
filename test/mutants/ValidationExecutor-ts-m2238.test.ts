import { Validator } from '../../src/validation/Validator';

describe('ValidationExecutor missing metadata warning', () => {
  it('should warn about missing validation metadata when debug messages are enabled', () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    try {
      const validator = new Validator();
      const errors = validator.validateSync({ title: '' }, { enableDebugMessages: true });

      expect(errors).toHaveLength(1);
      expect(errors[0].constraints).toEqual({ unknownValue: 'an unknown value was passed to the validate function' });
      expect(warnSpy).toHaveBeenCalledTimes(1);
      expect(warnSpy.mock.calls[0][0]).toContain('No validation metadata found. No validation will be  performed.');
    } finally {
      warnSpy.mockRestore();
    }
  });
});

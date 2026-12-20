import { Validator } from '../../src/validation/Validator';

describe('ValidationExecutor', () => {
  it('should warn about missing metadata when enableDebugMessages is true', () => {
    const validator = new Validator();
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => undefined);

    try {
      validator.validateSync({}, { enableDebugMessages: true });

      expect(warnSpy).toHaveBeenCalledTimes(1);
      expect(warnSpy.mock.calls[0][0]).toContain('No validation metadata found. No validation will be  performed.');
    } finally {
      warnSpy.mockRestore();
    }
  });
});

import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('ValidationExecutor debug warning', () => {
  it('should warn when no metadata exists and enableDebugMessages is true', async () => {
    class MyClass {
      title: string = 'valid';
    }

    const model = new MyClass();

    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    try {
      await validator.validate(model, { enableDebugMessages: true });
      expect(warnSpy).toHaveBeenCalledTimes(1);
      expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('No validation metadata found'));
    } finally {
      warnSpy.mockRestore();
    }
  });
});

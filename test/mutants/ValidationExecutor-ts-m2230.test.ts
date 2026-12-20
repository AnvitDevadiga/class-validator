import { IsNotEmpty } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('ValidationExecutor debug warning', () => {
  it('should not warn when metadata exists and enableDebugMessages is not set', async () => {
    class MyClass {
      @IsNotEmpty()
      title: string = '';
    }

    const model = new MyClass();
    model.title = 'valid';

    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    try {
      const errors = await validator.validate(model);
      expect(errors.length).toEqual(0);
      expect(warnSpy).toHaveBeenCalledTimes(0);
    } finally {
      warnSpy.mockRestore();
    }
  });
});

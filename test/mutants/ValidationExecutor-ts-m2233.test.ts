import { IsNotEmpty } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

class Post {
  @IsNotEmpty()
  title: string;

  constructor(title: string) {
    this.title = title;
  }
}

describe('ValidationExecutor', () => {
  it('should not warn about missing metadata when validation metadata is registered and debug messages are enabled', () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    try {
      const validator = new Validator();
      const errors = validator.validateSync(new Post(''), { enableDebugMessages: true });

      expect(warnSpy).not.toHaveBeenCalled();
      expect(errors).toHaveLength(1);
      expect(errors[0].property).toBe('title');
      expect(errors[0].constraints).toEqual({ isNotEmpty: 'title should not be empty' });
    } finally {
      warnSpy.mockRestore();
    }
  });
});

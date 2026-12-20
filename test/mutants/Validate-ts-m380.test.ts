import { ValidatorConstraint } from '../../src/decorator/decorators';

describe('ValidatorConstraint decorator', () => {
  it('should throw a TypeError when the decorated class has no name and no name option is given', () => {
    class Unnamed {}
    Object.defineProperty(Unnamed, 'name', { value: undefined });
    expect(() => ValidatorConstraint()(Unnamed)).toThrow(TypeError);
  });
});

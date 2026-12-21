import { Contains } from '../../src/decorator/string/Contains';
import { Validator } from '../../src/validation/Validator';

describe('MetadataStorage inherited metadata group matching', () => {
  const validator = new Validator();

  class Parent {
    @Contains('hello', { groups: ['greeting', 'farewell'] })
    title: string;
  }

  class Child extends Parent {}

  it('should keep inherited metadata when one of its groups is requested', () => {
    const child = new Child();
    child.title = 'bye';

    const errors = validator.validateSync(child, { groups: ['farewell'] });
    expect(errors.length).toEqual(1);
    expect(errors[0].property).toEqual('title');
    expect(errors[0].constraints).toEqual({ contains: 'title must contain a hello string' });
  });
});

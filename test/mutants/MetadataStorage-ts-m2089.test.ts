import { Contains } from '../../src/decorator/string/Contains';
import { Validator } from '../../src/validation/Validator';

describe('MetadataStorage inherited metadata group filtering', () => {
  const validator = new Validator();

  class Parent {
    @Contains('hello', { groups: ['greeting'] })
    title: string;
  }

  class Child extends Parent {}

  it('should include inherited metadata whose groups match the requested groups', () => {
    const child = new Child();
    child.title = 'bye';

    const errors = validator.validateSync(child, { groups: ['greeting'] });
    expect(errors.length).toEqual(1);
    expect(errors[0].property).toEqual('title');
    expect(errors[0].constraints).toEqual({ contains: 'title must contain a hello string' });
  });
});

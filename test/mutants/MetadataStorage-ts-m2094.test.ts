import { Contains } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

class InheritanceParent {
  @Contains('hello', {
    groups: ['title-validation'],
  })
  title: string;
}

class InheritanceChild extends InheritanceParent {
  @Contains('world', {
    always: true,
  })
  text: string;
}

describe('inherited metadata filtered by groups', () => {
  it('should skip inherited metadata whose groups do not match the requested groups', () => {
    const child = new InheritanceChild();
    child.title = 'bye';
    child.text = 'hello world';
    return validator.validate(child, { groups: ['other-group'] }).then(errors => {
      expect(errors.length).toEqual(0);
    });
  });

  it('should validate inherited metadata whose groups match the requested groups', () => {
    const child = new InheritanceChild();
    child.title = 'bye';
    child.text = 'hello world';
    return validator.validate(child, { groups: ['title-validation'] }).then(errors => {
      expect(errors.length).toEqual(1);
      expect(errors[0].property).toEqual('title');
    });
  });
});

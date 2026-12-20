import { Validator } from '../../src/validation/Validator';
import { ValidationArguments } from '../../src/validation/ValidationArguments';
import { registerDecorator } from '../../src/register-decorator';

const validator = new Validator();

describe('registerDecorator with an inline validator without defaultMessage', () => {
  function IsFilled() {
    return function (object: object, propertyName: string): void {
      registerDecorator({
        target: object.constructor,
        propertyName: propertyName,
        name: 'isFilledWithoutDefaultMessage',
        validator: {
          validate(value: any, args: ValidationArguments): boolean {
            return typeof value === 'string' && value.length > 0;
          },
        },
      });
    };
  }

  class Post {
    @IsFilled()
    title: string;
  }

  it('should produce an empty message when the validator has no defaultMessage', () => {
    const post = new Post();
    post.title = '';

    return validator.validate(post).then(errors => {
      expect(errors.length).toEqual(1);
      expect(errors[0].constraints).toEqual({ isFilledWithoutDefaultMessage: '' });
    });
  });
});

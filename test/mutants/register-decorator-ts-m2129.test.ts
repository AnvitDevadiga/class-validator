import { registerDecorator } from '../../src/register-decorator';
import { ValidatorConstraint } from '../../src/decorator/decorators';
import { ValidatorConstraintInterface } from '../../src/validation/ValidatorConstraintInterface';
import { MetadataStorage, getMetadataStorage } from '../../src/metadata/MetadataStorage';
import { useContainer } from '../../src/container';

class Target {
  prop: any;
}

describe('registerDecorator with a class validator', () => {
  beforeAll(() => {
    useContainer(
      {
        get: (someClass: unknown) => (someClass === MetadataStorage ? getMetadataStorage() : undefined),
      },
      { fallback: true }
    );
  });

  it('should throw a message naming the target and property when the validator class has more than one constraint registration', () => {
    class DuplicateConstraint implements ValidatorConstraintInterface {
      validate(): boolean {
        return true;
      }
    }
    ValidatorConstraint({ name: 'duplicateConstraint' })(DuplicateConstraint);
    ValidatorConstraint({ name: 'duplicateConstraint' })(DuplicateConstraint);

    let thrown: unknown;
    try {
      registerDecorator({ target: Target, propertyName: 'prop', name: 'duplicate', validator: DuplicateConstraint });
    } catch (e) {
      thrown = e;
    }
    expect(thrown).toBe(
      'More than one implementation of ValidatorConstraintInterface found for validator on: Target:prop'
    );
  });

  it('should not throw when the validator class has exactly one constraint registration', () => {
    class SingleConstraint implements ValidatorConstraintInterface {
      validate(): boolean {
        return true;
      }
    }
    ValidatorConstraint({ name: 'singleConstraint' })(SingleConstraint);

    expect(() =>
      registerDecorator({ target: Target, propertyName: 'prop', name: 'single', validator: SingleConstraint })
    ).not.toThrow();
  });
});

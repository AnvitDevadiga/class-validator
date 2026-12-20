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

  it('should not throw when the validator class has exactly one constraint registration', () => {
    class SingleRegistrationConstraint implements ValidatorConstraintInterface {
      validate(): boolean {
        return true;
      }
    }
    ValidatorConstraint({ name: 'singleRegistrationConstraint' })(SingleRegistrationConstraint);

    let thrown: unknown;
    try {
      registerDecorator({
        target: Target,
        propertyName: 'prop',
        name: 'singleRegistration',
        validator: SingleRegistrationConstraint,
      });
    } catch (e) {
      thrown = e;
    }
    expect(thrown).toBeUndefined();
  });
});

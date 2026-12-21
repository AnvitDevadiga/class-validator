import { registerDecorator } from '../../src/register-decorator';
import { ValidatorConstraint } from '../../src/decorator/decorators';
import { ValidatorConstraintInterface } from '../../src/validation/ValidatorConstraintInterface';
import { MetadataStorage, getMetadataStorage } from '../../src/metadata/MetadataStorage';
import { useContainer } from '../../src/container';

class Target {
  prop: any;
}

describe('registerDecorator with a duplicated class validator', () => {
  beforeAll(() => {
    useContainer(
      {
        get: (someClass: unknown) => (someClass === MetadataStorage ? getMetadataStorage() : undefined),
      },
      { fallback: true }
    );
  });

  it('should throw the duplicate implementation message when the validator class is registered twice', () => {
    class RepeatedConstraint implements ValidatorConstraintInterface {
      validate(): boolean {
        return true;
      }
    }
    ValidatorConstraint({ name: 'repeatedConstraint' })(RepeatedConstraint);
    ValidatorConstraint({ name: 'repeatedConstraint' })(RepeatedConstraint);

    let thrown: unknown;
    try {
      registerDecorator({ target: Target, propertyName: 'prop', name: 'repeated', validator: RepeatedConstraint });
    } catch (e) {
      thrown = e;
    }
    expect(thrown).toEqual(
      'More than one implementation of ValidatorConstraintInterface found for validator on: Target:prop'
    );
  });
});

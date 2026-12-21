import { IsPort } from '../../src/decorator/string/IsPort';
import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

class IsPortModel {
  @IsPort()
  port: any;
}

describe('IsPort constraint name', () => {
  it('should report the isPort constraint key for an invalid port', () => {
    const model = new IsPortModel();
    model.port = 'abc';
    return validator.validate(model).then(errors => {
      expect(errors.length).toEqual(1);
      expect(Object.keys(errors[0].constraints)).toEqual(['isPort']);
    });
  });

  it('should pass for a valid port number string', () => {
    const model = new IsPortModel();
    model.port = '8080';
    return validator.validate(model).then(errors => {
      expect(errors.length).toEqual(0);
    });
  });
});

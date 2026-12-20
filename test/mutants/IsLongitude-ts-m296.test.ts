import { IsLongitude } from '../../src/decorator/decorators';
import { Validator } from '../../src/validation/Validator';

describe('IsLongitude default message', () => {
  class Place {
    @IsLongitude()
    longitude: string;
  }

  it('should report the default longitude message when the value is invalid', () => {
    const validator = new Validator();
    const place = new Place();
    place.longitude = '181';

    const errors = validator.validateSync(place);
    expect(errors.length).toBe(1);
    expect(errors[0].constraints).toEqual({
      isLongitude: 'longitude must be a longitude string or number',
    });
  });
});

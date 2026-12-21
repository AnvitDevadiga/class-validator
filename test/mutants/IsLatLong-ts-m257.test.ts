import { Validator } from '../../src/validation/Validator';
import { IsLatLong } from '../../src/decorator/common/IsLatLong';

const validator = new Validator();

class IsLatLongTarget {
  @IsLatLong()
  coordinates: any;
}

describe('IsLatLong default message', () => {
  it('should report the latitude,longitude message for an invalid value', () => {
    const errors = validator.validateSync(Object.assign(new IsLatLongTarget(), { coordinates: 'foo' }));
    expect(errors).toHaveLength(1);
    expect(errors[0].constraints).toEqual({
      isLatLong: 'coordinates must be a latitude,longitude string',
    });
  });
});

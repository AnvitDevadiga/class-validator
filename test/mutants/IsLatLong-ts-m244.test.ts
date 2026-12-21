import { IsLatLong } from '../../src/decorator/common/IsLatLong';
import { validateSync } from '../../src/index';

describe('IsLatLong', () => {
  class Sample {
    @IsLatLong()
    someProperty: any;
  }

  it('should report the isLatLong constraint key when the value is invalid', () => {
    const sample = new Sample();
    sample.someProperty = 'not-a-lat-long';

    const errors = validateSync(sample);

    expect(errors).toHaveLength(1);
    expect(errors[0].constraints).toEqual({
      isLatLong: 'someProperty must be a latitude,longitude string',
    });
  });
});

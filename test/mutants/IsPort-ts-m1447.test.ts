import { IsPort } from '../../src/decorator/string/IsPort';
import { validateSync } from '../../src';

class IsPortMessageTarget {
  @IsPort()
  prop: any;
}

describe('IsPort default message', () => {
  it('should report the default message with the property name for an invalid port', () => {
    const errors = validateSync(Object.assign(new IsPortMessageTarget(), { prop: 'abc' }));
    expect(errors).toHaveLength(1);
    expect(errors[0].constraints).toEqual({ isPort: 'prop must be a port' });
  });
});

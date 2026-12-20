import { IsDateString } from '../../src/decorator/string/IsDateString';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

const options = { strict: true, strictSeparator: true };

class IsDateStringTarget {
  @IsDateString(options)
  prop: any;
}

describe('IsDateString decorator', () => {
  const getMetadata = () => {
    const [metadata] = getMetadataStorage()
      .getTargetValidationMetadatas(IsDateStringTarget, '', true, false)
      .filter(m => m.propertyName === 'prop');
    return metadata;
  };

  it('should register the validation options as the constraints', () => {
    expect(getMetadata().constraints).toHaveLength(1);
    expect(getMetadata().constraints).toEqual([options]);
  });
});

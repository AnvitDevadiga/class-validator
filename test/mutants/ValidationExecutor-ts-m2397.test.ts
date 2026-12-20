import { validateSync, IsString } from '../../src';

class SkipUndefinedModel {
  @IsString()
  name: string;
}

describe('ValidationExecutor skipUndefinedProperties', () => {
  it('should return no errors for an undefined property when skipUndefinedProperties is true', () => {
    const model = new SkipUndefinedModel();
    const errors = validateSync(model, { skipUndefinedProperties: true });
    expect(errors).toHaveLength(0);
  });
});

import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('Validator validateSync options with a schema name', () => {
  it('should apply validator options passed alongside the schema name and object', () => {
    const target = { name: 'value' };

    expect(validator.validateSync('UnregisteredMutant2730Schema', target, { forbidUnknownValues: false })).toHaveLength(
      0
    );
    expect(validator.validateSync('UnregisteredMutant2730Schema', target)).toHaveLength(1);
  });
});

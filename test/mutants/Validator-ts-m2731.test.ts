import { Validator } from '../../src/validation/Validator';

const validator = new Validator();

describe('Validator validateSync options with a schema name', () => {
  it('should read validator options from the third argument when a schema name is given', () => {
    const target = { name: 'value' };

    expect(validator.validateSync('UnregisteredMutant2731Schema', target, { forbidUnknownValues: false })).toHaveLength(
      0
    );
    expect(validator.validateSync('UnregisteredMutant2731Schema', target)).toHaveLength(1);
  });
});

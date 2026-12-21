import { IsISO4217CurrencyCode, validateSync } from '../../src';

class CurrencyHolder {
  @IsISO4217CurrencyCode()
  currency: string;

  constructor(currency: string) {
    this.currency = currency;
  }
}

describe('IsISO4217CurrencyCode default message', () => {
  it('should report the default message for an invalid currency code', () => {
    const errors = validateSync(new CurrencyHolder('USS'));
    expect(errors.length).toEqual(1);
    expect(errors[0].property).toEqual('currency');
    expect(Object.values(errors[0].constraints)).toEqual(['currency must be a valid ISO4217 currency code']);
  });

  it('should pass for a valid currency code', () => {
    expect(validateSync(new CurrencyHolder('EUR')).length).toEqual(0);
  });
});

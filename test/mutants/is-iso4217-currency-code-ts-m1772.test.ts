import { IsISO4217CurrencyCode, validateSync } from '../../src';

class CurrencyHolder {
  @IsISO4217CurrencyCode()
  currency: string;

  constructor(currency: string) {
    this.currency = currency;
  }
}

describe('IsISO4217CurrencyCode default message', () => {
  it('should include the property name and the currency message for an invalid code', () => {
    const errors = validateSync(new CurrencyHolder('XXXX'));
    expect(errors.length).toEqual(1);
    expect(errors[0].constraints).toEqual({
      isISO4217CurrencyCode: 'currency must be a valid ISO4217 currency code',
    });
  });

  it('should pass for a valid currency code', () => {
    expect(validateSync(new CurrencyHolder('USD')).length).toEqual(0);
  });
});

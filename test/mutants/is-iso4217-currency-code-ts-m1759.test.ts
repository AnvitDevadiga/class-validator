import { IsISO4217CurrencyCode, validateSync } from '../../src';

class CurrencyHolder {
  @IsISO4217CurrencyCode()
  currency: string;

  constructor(currency: string) {
    this.currency = currency;
  }
}

describe('IsISO4217CurrencyCode constraint name', () => {
  it('should report the constraint under the isISO4217CurrencyCode key', () => {
    const errors = validateSync(new CurrencyHolder('USS'));
    expect(errors.length).toEqual(1);
    expect(Object.keys(errors[0].constraints)).toEqual(['isISO4217CurrencyCode']);
  });
});

use kiilonova_core::money::{Currency, Money, MoneyError};

#[test]
fn adds_same_currency() {
    let a = Money::from_major(10, Currency::Usd);
    let b = Money::from_minor(250, Currency::Usd);
    assert_eq!(a.checked_add(b).unwrap().minor(), 1250);
}

#[test]
fn refuses_to_mix_currencies() {
    let usd = Money::from_major(1, Currency::Usd);
    let mxn = Money::from_major(18, Currency::Mxn);
    assert_eq!(usd.checked_add(mxn), Err(MoneyError::CurrencyMismatch { left: Currency::Usd, right: Currency::Mxn }));
}

#[test]
fn explicit_conversion_is_the_only_cross_currency_path() {
    // 1,000.00 USD at 18.50 MXN per USD (1850 minor MXN per major USD)
    let usd = Money::from_major(1000, Currency::Usd);
    let mxn = usd.convert(Currency::Mxn, 1850).unwrap();
    assert_eq!(mxn, Money::from_major(18_500, Currency::Mxn));
}

#[test]
fn detects_overflow() {
    let max = Money::from_minor(i128::MAX, Currency::Mxn);
    assert_eq!(max.checked_add(Money::from_minor(1, Currency::Mxn)), Err(MoneyError::Overflow));
}

#[test]
fn formats_with_scale() {
    assert_eq!(Money::from_minor(-12345, Currency::Mxn).to_string(), "-123.45 MXN");
    assert_eq!(Money::from_minor(1, Currency::Btc).to_string(), "0.00000001 BTC");
}

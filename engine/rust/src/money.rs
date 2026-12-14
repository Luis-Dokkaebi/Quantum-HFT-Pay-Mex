//! Typed money and market units. Integer minor units: never floating point for balances.
use std::fmt;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
pub enum Currency {
    Usd,
    Mxn,
    Btc,
}

impl Currency {
    /// Number of minor units per major unit.
    pub const fn scale(self) -> i128 {
        match self {
            Currency::Usd | Currency::Mxn => 100,
            Currency::Btc => 100_000_000,
        }
    }
    pub const fn code(self) -> &'static str {
        match self {
            Currency::Usd => "USD",
            Currency::Mxn => "MXN",
            Currency::Btc => "BTC",
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum MoneyError {
    CurrencyMismatch { left: Currency, right: Currency },
    Overflow,
}

impl fmt::Display for MoneyError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            MoneyError::CurrencyMismatch { left, right } => write!(f, "currency mismatch: {} vs {}", left.code(), right.code()),
            MoneyError::Overflow => write!(f, "arithmetic overflow"),
        }
    }
}
impl std::error::Error for MoneyError {}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Money {
    minor: i128,
    currency: Currency,
}

impl Money {
    pub const fn from_minor(minor: i128, currency: Currency) -> Self {
        Self { minor, currency }
    }
    pub fn from_major(major: i64, currency: Currency) -> Self {
        Self { minor: i128::from(major) * currency.scale(), currency }
    }
    pub const fn minor(&self) -> i128 {
        self.minor
    }
    pub const fn currency(&self) -> Currency {
        self.currency
    }
    /// Adds two amounts; returns an error instead of silently mixing currencies.
    pub fn checked_add(self, other: Money) -> Result<Money, MoneyError> {
        if self.currency != other.currency {
            return Err(MoneyError::CurrencyMismatch { left: self.currency, right: other.currency });
        }
        self.minor.checked_add(other.minor).map(|m| Money::from_minor(m, self.currency)).ok_or(MoneyError::Overflow)
    }
    pub fn checked_sub(self, other: Money) -> Result<Money, MoneyError> {
        if self.currency != other.currency {
            return Err(MoneyError::CurrencyMismatch { left: self.currency, right: other.currency });
        }
        self.minor.checked_sub(other.minor).map(|m| Money::from_minor(m, self.currency)).ok_or(MoneyError::Overflow)
    }
    /// Explicit conversion with a rate expressed as `quote minor units per base major unit`
    /// is deliberately the only cross-currency path, and it is visible at call sites.
    pub fn convert(self, to: Currency, rate_minor_per_major: i128) -> Result<Money, MoneyError> {
        let scaled = self.minor.checked_mul(rate_minor_per_major).ok_or(MoneyError::Overflow)?;
        Ok(Money::from_minor(scaled / self.currency.scale(), to))
    }
}

impl fmt::Display for Money {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        let s = self.currency.scale();
        let sign = if self.minor < 0 { "-" } else { "" };
        let a = self.minor.abs();
        let digits = (s as f64).log10() as usize;
        write!(f, "{sign}{}.{:0width$} {}", a / s, a % s, self.currency.code(), width = digits)
    }
}

/// Basis points. Kept as a distinct type so it cannot be confused with a percentage.
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
pub struct Bps(pub i64);

/// Price in integer ticks.
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash)]
pub struct Ticks(pub i64);

/// Order quantity in lots.
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
pub struct Lots(pub i64);

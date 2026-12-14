//! Deterministic pre-trade risk gate. Every check is explicit, ordered and testable.
use std::collections::{HashSet, VecDeque};

use crate::money::{Bps, Lots, Ticks};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
pub enum Side {
    Buy,
    Sell,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct OrderRequest {
    pub client_order_id: u64,
    pub side: Side,
    pub qty: Lots,
    pub limit: Ticks,
    pub ts_ms: u64,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct MarketState {
    pub mid: Ticks,
    pub last_update_ms: u64,
    pub connected: bool,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Limits {
    pub max_order_qty: Lots,
    pub price_collar: Bps,
    pub max_abs_position: Lots,
    pub max_orders_per_window: usize,
    pub window_ms: u64,
    pub stale_after_ms: u64,
    pub daily_loss_limit_ticks: i64,
}

/// Why an order was rejected. Ordered as evaluated.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Reject {
    KillSwitch,
    Disconnected,
    DailyLossLimit,
    StaleData,
    InvalidQty,
    MaxOrderSize,
    PriceCollar,
    DuplicateOrderId,
    PositionLimit,
    RateLimit,
}

/// Proof that an order passed every check. Constructible only inside this module.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct ApprovedOrder {
    order: OrderRequest,
}

impl ApprovedOrder {
    pub fn order(&self) -> &OrderRequest {
        &self.order
    }
}

#[derive(Debug)]
pub struct RiskGate {
    limits: Limits,
    kill_switch: bool,
    position: i64,
    realized_pnl_ticks: i64,
    seen_ids: HashSet<u64>,
    recent: VecDeque<u64>,
}

impl RiskGate {
    pub fn new(limits: Limits) -> Self {
        Self { limits, kill_switch: false, position: 0, realized_pnl_ticks: 0, seen_ids: HashSet::new(), recent: VecDeque::new() }
    }

    /// Independent kill switch: once engaged, every order is rejected until a human resets it.
    pub fn engage_kill_switch(&mut self) {
        self.kill_switch = true;
    }
    pub fn reset_kill_switch_by_human(&mut self, approver: &str) -> Result<(), &'static str> {
        if approver.trim().is_empty() {
            return Err("approver required");
        }
        self.kill_switch = false;
        Ok(())
    }

    pub fn position(&self) -> i64 {
        self.position
    }

    /// Records a fill (post-trade) so position and loss limits stay consistent.
    pub fn on_fill(&mut self, side: Side, qty: Lots, pnl_ticks: i64) {
        self.position += match side {
            Side::Buy => qty.0,
            Side::Sell => -qty.0,
        };
        self.realized_pnl_ticks += pnl_ticks;
        if self.realized_pnl_ticks <= -self.limits.daily_loss_limit_ticks {
            self.kill_switch = true;
        }
    }

    pub fn check(&mut self, o: OrderRequest, m: MarketState) -> Result<ApprovedOrder, Reject> {
        let l = self.limits;
        if self.kill_switch {
            return Err(Reject::KillSwitch);
        }
        if !m.connected {
            return Err(Reject::Disconnected);
        }
        if self.realized_pnl_ticks <= -l.daily_loss_limit_ticks {
            return Err(Reject::DailyLossLimit);
        }
        if o.ts_ms.saturating_sub(m.last_update_ms) > l.stale_after_ms {
            return Err(Reject::StaleData);
        }
        if o.qty.0 <= 0 {
            return Err(Reject::InvalidQty);
        }
        if o.qty > l.max_order_qty {
            return Err(Reject::MaxOrderSize);
        }
        // |limit - mid| / mid in bps, integer math (i128 to avoid overflow).
        let dev = i128::from((o.limit.0 - m.mid.0).abs()) * 10_000;
        if m.mid.0 <= 0 || dev > i128::from(l.price_collar.0) * i128::from(m.mid.0) {
            return Err(Reject::PriceCollar);
        }
        if self.seen_ids.contains(&o.client_order_id) {
            return Err(Reject::DuplicateOrderId);
        }
        let projected = self.position + if o.side == Side::Buy { o.qty.0 } else { -o.qty.0 };
        if projected.abs() > l.max_abs_position.0 {
            return Err(Reject::PositionLimit);
        }
        while let Some(&t) = self.recent.front() {
            if o.ts_ms.saturating_sub(t) >= l.window_ms {
                self.recent.pop_front();
            } else {
                break;
            }
        }
        if self.recent.len() >= l.max_orders_per_window {
            return Err(Reject::RateLimit);
        }
        self.recent.push_back(o.ts_ms);
        self.seen_ids.insert(o.client_order_id);
        Ok(ApprovedOrder { order: o })
    }
}

use kiilonova_core::execution::ExecutionGateway;
use kiilonova_core::money::{Bps, Lots, Ticks};
use kiilonova_core::risk_gate::{Limits, MarketState, OrderRequest, Reject, RiskGate, Side};

const LIMITS: Limits = Limits {
    max_order_qty: Lots(100),
    price_collar: Bps(50),
    max_abs_position: Lots(250),
    max_orders_per_window: 5,
    window_ms: 1_000,
    stale_after_ms: 500,
    daily_loss_limit_ticks: 10_000,
};
const MKT: MarketState = MarketState { mid: Ticks(10_000), last_update_ms: 1_000, connected: true };

fn order(id: u64, side: Side, qty: i64, limit: i64, ts: u64) -> OrderRequest {
    OrderRequest { client_order_id: id, side, qty: Lots(qty), limit: Ticks(limit), ts_ms: ts }
}

#[test]
fn approves_in_limit_order_and_gateway_journals_it() {
    let mut g = RiskGate::new(LIMITS);
    let ok = g.check(order(1, Side::Buy, 10, 10_010, 1_100), MKT).unwrap();
    let mut gw = ExecutionGateway::default();
    assert_eq!(gw.submit(ok), 1);
    assert_eq!(gw.journal()[0].order().client_order_id, 1);
}

#[test]
fn rejects_each_control() {
    let mut g = RiskGate::new(LIMITS);
    assert_eq!(g.check(order(1, Side::Buy, 101, 10_000, 1_100), MKT), Err(Reject::MaxOrderSize));
    assert_eq!(g.check(order(2, Side::Buy, 0, 10_000, 1_100), MKT), Err(Reject::InvalidQty));
    assert_eq!(g.check(order(3, Side::Buy, 10, 10_051, 1_100), MKT), Err(Reject::PriceCollar));
    assert_eq!(g.check(order(4, Side::Buy, 10, 10_000, 1_600), MKT), Err(Reject::StaleData));
    assert_eq!(g.check(order(5, Side::Buy, 10, 10_000, 1_100), MarketState { connected: false, ..MKT }), Err(Reject::Disconnected));
    g.check(order(6, Side::Buy, 10, 10_000, 1_100), MKT).unwrap();
    assert_eq!(g.check(order(6, Side::Buy, 10, 10_000, 1_100), MKT), Err(Reject::DuplicateOrderId));
}

#[test]
fn collar_boundary_is_inclusive() {
    let mut g = RiskGate::new(LIMITS);
    assert!(g.check(order(1, Side::Buy, 1, 10_050, 1_100), MKT).is_ok());
    assert!(g.check(order(2, Side::Sell, 1, 9_950, 1_100), MKT).is_ok());
}

#[test]
fn position_limit_uses_projected_position() {
    let mut g = RiskGate::new(LIMITS);
    g.on_fill(Side::Buy, Lots(200), 0);
    assert_eq!(g.check(order(1, Side::Buy, 60, 10_000, 1_100), MKT), Err(Reject::PositionLimit));
    assert!(g.check(order(2, Side::Sell, 60, 10_000, 1_100), MKT).is_ok());
}

#[test]
fn rate_limit_window_slides() {
    let mut g = RiskGate::new(LIMITS);
    let m = MarketState { last_update_ms: 5_000, ..MKT };
    for i in 0..5 {
        g.check(order(i, Side::Buy, 1, 10_000, 5_000 + i), m).unwrap();
    }
    assert_eq!(g.check(order(10, Side::Buy, 1, 10_000, 5_010), m), Err(Reject::RateLimit));
    let later = MarketState { last_update_ms: 6_100, ..MKT };
    assert!(g.check(order(11, Side::Buy, 1, 10_000, 6_100), later).is_ok());
}

#[test]
fn kill_switch_blocks_everything_until_human_reset() {
    let mut g = RiskGate::new(LIMITS);
    g.engage_kill_switch();
    assert_eq!(g.check(order(1, Side::Buy, 1, 10_000, 1_100), MKT), Err(Reject::KillSwitch));
    assert!(g.reset_kill_switch_by_human("  ").is_err());
    g.reset_kill_switch_by_human("risk-officer").unwrap();
    assert!(g.check(order(2, Side::Buy, 1, 10_000, 1_100), MKT).is_ok());
}

#[test]
fn daily_loss_limit_trips_kill_switch() {
    let mut g = RiskGate::new(LIMITS);
    g.on_fill(Side::Buy, Lots(1), -10_000);
    assert_eq!(g.check(order(1, Side::Sell, 1, 10_000, 1_100), MKT), Err(Reject::KillSwitch));
}

/// Property test (std-only, seeded LCG): every approved order satisfies every limit,
/// and the position never exceeds the limit after fills.
#[test]
fn property_approved_orders_always_within_limits() {
    let mut seed: u64 = 0x2027;
    let mut next = || {
        seed = seed.wrapping_mul(6364136223846793005).wrapping_add(1442695040888963407);
        (seed >> 33) as i64
    };
    let mut g = RiskGate::new(Limits { max_orders_per_window: usize::MAX, ..LIMITS });
    for i in 0..20_000u64 {
        let side = if next() % 2 == 0 { Side::Buy } else { Side::Sell };
        let qty = next() % 220 - 10;
        let limit = 10_000 + (next() % 200 - 100);
        let ts = 1_000 + (next() % 900) as u64;
        let o = order(i % 15_000, side, qty, limit, ts);
        if let Ok(a) = g.check(o, MKT) {
            let o = a.order();
            assert!(o.qty.0 > 0 && o.qty <= LIMITS.max_order_qty);
            assert!((o.limit.0 - MKT.mid.0).abs() * 10_000 <= LIMITS.price_collar.0 * MKT.mid.0);
            assert!(o.ts_ms - MKT.last_update_ms <= LIMITS.stale_after_ms);
            g.on_fill(o.side, o.qty, 0);
            assert!(g.position().abs() <= LIMITS.max_abs_position.0);
        }
    }
}

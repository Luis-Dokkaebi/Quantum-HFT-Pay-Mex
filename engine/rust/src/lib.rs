//! Kiilonova core (research prototype).
//!
//! * [`money`]: typed currencies and units: amounts in different currencies cannot be added.
//! * [`risk_gate`]: deterministic pre-trade controls. The only way to obtain an
//!   [`risk_gate::ApprovedOrder`] is through [`risk_gate::RiskGate::check`], and the
//!   [`execution::ExecutionGateway`] accepts nothing else, so no agent (LLM or otherwise)
//!   can bypass the gate at the type level.
//! * [`execution`]: paper-trading gateway. Live routing is intentionally not implemented.
#![forbid(unsafe_code)]

pub mod execution;
pub mod money;
pub mod risk_gate;

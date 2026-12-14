//! Paper-trading execution gateway. There is no live venue adapter in this crate:
//! enabling real execution requires validation, authorization, contracts and legal review.
use crate::risk_gate::ApprovedOrder;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Mode {
    PaperOnly,
}

#[derive(Debug, Default)]
pub struct ExecutionGateway {
    journal: Vec<ApprovedOrder>,
}

impl ExecutionGateway {
    pub const MODE: Mode = Mode::PaperOnly;

    /// Accepts only orders that passed the risk gate (enforced by the type system).
    pub fn submit(&mut self, order: ApprovedOrder) -> usize {
        self.journal.push(order);
        self.journal.len()
    }

    /// Append-only audit journal of simulated submissions.
    pub fn journal(&self) -> &[ApprovedOrder] {
        &self.journal
    }
}

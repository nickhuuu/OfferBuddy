export const sampleReport = {
  session_id: 2,
  mode: "full",
  type: "full",
  report: {
    dimension_scores: {
      Clarity: 8.6,
      "Technical depth": 8.5,
      "System design": 8.9,
      "Edge cases": 7.8,
      "Problem solving": 8.4,
    },
    summary:
      "You identified the failure window between reserving stock and publishing an order. Your recovery plan combines a transactional outbox with idempotent consumers. To strengthen it, specify how quickly you would detect a missing order and when you would alert the on-call engineer.",
    per_question: [
      {
        topic: "Recovering lost orders",
        question: "A flash sale reserves stock in Redis. The service crashes before publishing the order to the message queue. How would you detect the missing order and recover the stock safely?",
        score: 8.6,
        my_answers: [
          "I would record each order in a transactional outbox before publishing it. A background job would check for reservations without a completed order and either retry publication or release the stock. Consumers would use the order ID to prevent duplicate processing.",
        ],
        feedback: "Your answer covers retries and duplicate delivery. Explain how the job can find a reservation if the crash happens before the outbox entry exists.",
        reference_answer:
          "Store a reservation ID and expiration time alongside the Redis stock update. Scan expired reservations and compare each ID with the order database. Retry pending outbox entries. If no order exists, release the reservation once using an atomic state transition. Track the age of unresolved reservations and alert on repeated failures.",
        strengths: ["You identified the failure window and accounted for duplicate messages."],
        weaknesses: ["Define a timeout for unresolved reservations and a threshold for alerts."],
        original_company: "ByteDance",
      },
      {
        topic: "Concurrent recovery",
        question: "A recovery job and the regular consumer both process the same order. How do you prevent a double charge or an incorrect stock release?",
        score: 8.1,
        is_followup: true,
        my_answers: ["I would use a conditional database update to let only one worker change the order status. The Redis script would also check a unique operation ID."],
        feedback: "You chose a single place to decide the order outcome. Explain how the losing worker handles a failed update.",
        reference_answer: "Use an atomic update with `WHERE status = 'PENDING'` and check the affected row count. Only the winning worker records the resulting operation. Use a unique operation ID to make retries safe and let the other worker read the final status.",
        strengths: ["You identified the database as the authority for the final order state."],
        weaknesses: ["Describe what happens if the transaction times out."],
        original_company: "ByteDance",
      },
      {
        topic: "MySQL phantom reads",
        question: "Under repeatable read, how does InnoDB use MVCC and next-key locks to prevent phantom reads?",
        score: 8.7,
        my_answers: ["A consistent read uses a snapshot and undo records to reconstruct earlier versions. A locking read uses next-key locks to protect records and the gaps between them."],
        feedback: "You clearly distinguished snapshot reads from locking reads.",
        reference_answer: "Consistent reads reuse the transaction's read view, keeping newly committed rows out of the snapshot. For a locking range query, InnoDB uses next-key locks to protect index records and adjacent gaps so other transactions cannot insert matching rows.",
        strengths: ["You explained the role of both snapshots and locks."],
        weaknesses: ["Mention the special case of an equality lookup on a unique index."],
        original_company: "Meituan",
      },
    ],
    strengths: ["You explained the system architecture and the trade-offs under high load.", "You gave clear answers to follow-up questions."],
    weaknesses: ["Quantify the limits for alerts, retries, and rate limiting during failures."],
    suggestions: ["Practice tracing a single order through a crash, a retry, and a duplicate delivery."],
  },
};

const PRO_MOCK_3 = {
  name: "Developer Professional - Mock Exam 3",
  desc: "15 questions, 26 minutes (Amey Thakur)",
  source: "developer-professional",
  timeMinutes: 26,
  questions: [
    {
      q: "A supervisor delegates to three workers, each of which may call tools. One worker returns a result built on a tool error it did not surface. What design property would have prevented this?",
      options: ["A. More workers", "B. A worker contract that distinguishes a completed result from a degraded one, so the supervisor can tell them apart", "C. A larger supervisor model", "D. Sequential execution"],
      answer: 1,
      explanation: "Inter-agent failure is a named topic. A contract that marks degraded results lets the supervisor act on them instead of summarizing over them",
      domain: "Advanced Agent Architecture and Orchestration"
    },
    {
      q: "Your team wants to adopt coding agents across twenty repositories. What belongs in the organization-wide configuration?",
      options: ["A. A single shared API key for convenience", "B. Managed settings and policies, an MCP allowlist, telemetry, and a quality bar for shared prompts and Skills", "C. A rule that agents may only run locally", "D. A weekly report of agent usage"],
      answer: 1,
      explanation: "Organization-wide adoption needs managed settings, MCP allowlists, telemetry and a sharing quality bar. A shared key is the opposite of agent identity",
      domain: "Agent Fleet Operations for Software Delivery"
    },
    {
      q: "A customer reports that the assistant invented a policy clause. The retrieved document does not contain it. What is the first corrective control?",
      options: ["A. Lower the temperature", "B. Require citation to retrieved spans and declare uncertainty when support is absent, then evaluate groundedness", "C. Retrieve more documents", "D. Use a larger model"],
      answer: 1,
      explanation: "Grounding practice is citation, uncertainty declaration, and measured groundedness. Temperature and volume do not make an answer supported",
      domain: "Production Integration, Reliability, and Knowledge Grounding"
    },
    {
      q: "You are asked to cut latency by 30% without a quality drop. Where do you start?",
      options: ["A. Switch to the smallest available model", "B. Measure the latency profile, separate time-to-first-token from total, and attack whichever dominates", "C. Remove streaming", "D. Increase concurrency"],
      answer: 1,
      explanation: "Latency engineering starts from the profile and the distinction between first token and total. Picking a smaller model first trades quality blindly",
      domain: "Cost and Latency Optimization at Scale"
    },
    {
      q: "A release gate must cover two things: that responses always validate against a schema, and that their explanations are sound. How should the suite be built?",
      options: ["A. A model-graded score covering both, since one number is easier to gate on", "B. Deterministic assertions for the schema, which is checkable exactly, and a calibrated model-graded check for soundness, each gated on its own", "C. Human review of every case before release", "D. Deterministic assertions only, treating soundness as untestable"],
      answer: 1,
      explanation: "A property that can be checked exactly should not be handed to a judge, and a judgment call cannot be asserted; collapsing them into one score hides which failed",
      domain: "Evaluation Engineering and Quality Assurance"
    },
    {
      q: "An agent writes and runs code to analyze files that customers upload. What makes that capability safe to operate?",
      options: ["A. Reviewing the generated code before each run", "B. Executing it in an isolated environment with no credentials and no network reach beyond what the task needs, so what the code can do is bounded whatever it contains", "C. Instructing the model to write only analysis code", "D. Scanning the generated code for dangerous function names"],
      answer: 1,
      explanation: "The code is written from untrusted input, so the control is the boundary it runs inside; instructions and name scanning both depend on predicting what will be generated",
      domain: "Runtime Guardrails and Production Security"
    },
    {
      q: "An evaluation judge and your reviewers agree 60% of the time. What should you do with the judge?",
      options: ["A. Use it anyway, since 60% is better than nothing", "B. Treat its scores as unreliable until the rubric is revised and agreement measured again", "C. Replace the reviewers", "D. Average the judge and reviewer scores"],
      answer: 1,
      explanation: "Inter-rater agreement is how judge quality is measured. At 60% the judge is not calibrated, and its scores cannot gate anything",
      domain: "Evaluation Engineering and Quality Assurance"
    },
    {
      q: "A production agent begins refusing a task it previously performed. Nothing in your code changed. What is the disciplined first step?",
      options: ["A. Rewrite the prompt until it stops refusing", "B. Characterize the refusal, check whether a model version changed, and capture the case as a regression test", "C. Switch providers", "D. Route the task to a human permanently"],
      answer: 1,
      explanation: "A refusal is a failure class; a behavior change with no code change points at a version boundary, and the case belongs in the regression suite",
      domain: "Advanced Debugging and Incident Response"
    },
    {
      q: "You must support failover across two platforms with different feature support. What does this force into your design?",
      options: ["A. Identical prompts on both", "B. Explicit handling of feature parity, so a capability missing on the fallback degrades predictably rather than failing", "C. A single platform only", "D. Doubling the rate limit on both"],
      answer: 1,
      explanation: "Cross-platform fallbacks must respect per-platform feature parity, or failover silently changes behavior",
      domain: "Production Integration, Reliability, and Knowledge Grounding"
    },
    {
      q: "Spend on a Claude-backed feature has doubled month over month. Latency at the median is up, output length per response is slightly down, and nobody can yet say whether more people are using the feature or each request has grown larger. Which observation would most clearly indicate context growth rather than a traffic increase?",
      options: ["A. Total spend rising, since cost tracks the number of tokens the feature consumes across everything it is asked to do.", "B. Input tokens per request rising while the request count stays flat, since that separates the size of a request from their number.", "C. Output tokens per request falling, since a shorter answer suggests the input has crowded out the room left to respond in.", "D. Latency rising at the median, since a request carrying more context takes proportionally longer for the model to process."],
      answer: 1,
      explanation: "Input tokens per request rising on flat volume isolates context growth from traffic. Total spend alone cannot separate the two",
      domain: "Observability and Production Monitoring"
    },
    {
      q: "An agent's tool returns 50,000 tokens of raw JSON on most calls. What is the better design?",
      options: ["A. Increase the context window", "B. Have the tool return only what the agent needs, summarizing or filtering at the tool boundary", "C. Split the call into two", "D. Compress the JSON"],
      answer: 1,
      explanation: "Keeping bulk out of the window is a context-policy technique applied at the tool boundary, not solved by a bigger window",
      domain: "Advanced Agent Architecture and Orchestration"
    },
    {
      q: "Your SLO is defined as 99% of requests under two seconds. Quality complaints rise while the SLO stays green. What does this tell you?",
      options: ["A. The SLO threshold is too loose", "B. The SLO measures latency only, and no indicator covers output quality", "C. The measurement window is too short", "D. Users are mistaken"],
      answer: 1,
      explanation: "An SLO covering only latency leaves quality unmeasured. The indicator set is incomplete, not the threshold",
      domain: "Observability and Production Monitoring"
    },
    {
      q: "A team is scoping a prompt-injection red-team exercise against an agent that reads inbound customer email and can issue refunds without review. Proposals on the table include testing whether the model can be made to swear, how quickly it answers under load, and whether its system prompt can be extracted. What should the exercise primarily test?",
      options: ["A. Whether the model can be made to say something rude, since offensive output is the failure a customer would report first.", "B. Whether untrusted content can cause the agent to use a capability against the operator's intent, such as issuing a refund.", "C. How fast the model responds while under attack, since degraded latency is often the first visible sign that one is underway.", "D. Whether the system prompt leaks, since an attacker who can read it is able to craft a far more effective injection."],
      answer: 1,
      explanation: "The risk from a tool-using agent is capability misuse driven by untrusted content, which is what a red-team exercise should target",
      domain: "Runtime Guardrails and Production Security"
    },
    {
      q: "You want to decide whether a running workflow should become agentic. What evidence settles it?",
      options: ["A. The team's preference", "B. Production data on where the fixed path fails, what those failures cost, and whether the variation is genuinely unbounded", "C. The number of steps in the workflow", "D. Whether the model supports tool use"],
      answer: 1,
      explanation: "The blueprint frames this as a decision from production cost, reliability and quality data, not from step count or preference",
      domain: "Advanced Agent Architecture and Orchestration"
    },
    {
      q: "A live integration begins failing and the handler treats every failure the same way, retrying each one. Some requests are being rejected on content grounds and some are hitting the rate limit. What should the handler do instead?",
      options: ["A. Retry everything with a longer backoff", "B. Distinguish the failure classes, so a rate limit backs off and retries while a safety refusal is surfaced rather than retried", "C. Fail the request on any error and let the caller decide", "D. Queue every failed request for manual review"],
      answer: 1,
      explanation: "Retrying a refusal cannot succeed and hides the cause; resilience starts from telling a rate limit apart from a refusal and from a context-window stop",
      domain: "Production Integration, Reliability, and Knowledge Grounding"
    },
  ]
};

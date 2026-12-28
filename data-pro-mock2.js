const PRO_MOCK_2 = {
  name: "Developer Professional - Mock Exam 2",
  desc: "15 questions, 26 minutes (Amey Thakur)",
  source: "developer-professional",
  timeMinutes: 26,
  questions: [
    {
      q: "Your Claude service is multi-tenant. One customer's batch job starves everyone else during business hours. What is the correct control?",
      options: ["A. Ask the customer to run the job overnight", "B. Per-tenant quotas with queueing, so one tenant cannot consume the shared rate limit", "C. A larger rate limit from the provider", "D. A faster model for the batch job"],
      answer: 1,
      explanation: "Multi-tenant quota and isolation is the named control. A bigger limit without quotas is consumed by the same tenant",
      domain: "Production Integration, Reliability, and Knowledge Grounding"
    },
    {
      q: "You are rolling out a new system prompt to a live agent. What makes the rollout reversible in practice rather than in principle?",
      options: ["A. Keeping the old prompt in a comment", "B. Versioned prompts, progressive rollout to a traffic slice, and a measured gate that triggers rollback", "C. Deploying at a quiet hour", "D. Telling support the prompt changed"],
      answer: 1,
      explanation: "Reversibility means versioning, a traffic slice, and a measured trigger. A quiet hour and a comment are hope, not rollback",
      domain: "Production Integration, Reliability, and Knowledge Grounding"
    },
    {
      q: "Traces show that one tool accounts for 70% of total agent latency, although it is called rarely. What should you examine?",
      options: ["A. The model's thinking time", "B. That tool's own latency distribution and whether its calls can run in parallel with others", "C. The total number of tools", "D. The size of the system prompt"],
      answer: 1,
      explanation: "Latency work starts from the profile. A rarely called tool dominating total latency points at that tool and at parallel execution",
      domain: "Cost and Latency Optimization at Scale"
    },
    {
      q: "An agent that passed every offline evaluation performs poorly on live traffic. What is the most likely gap?",
      options: ["A. The model changed between evaluation and deployment", "B. The offline set does not represent live input distribution, so online measurement is needed", "C. The agent needs a larger context window", "D. Production uses a different API key"],
      answer: 1,
      explanation: "Offline suites measure what you thought of; online evaluation measures what users actually send. The gap between them is the finding",
      domain: "Evaluation Engineering and Quality Assurance"
    },
    {
      q: "A regression suite takes 50 minutes and engineers have started skipping it. What is the right response?",
      options: ["A. Remove the suite", "B. Tier it: a fast subset gates every change, the full suite runs before release", "C. Require everyone to wait", "D. Run it only weekly"],
      answer: 1,
      explanation: "A gate people skip is not a gate. Tiering keeps fast feedback on every change and full coverage before release",
      domain: "Evaluation Engineering and Quality Assurance"
    },
    {
      q: "Your agent calls an internal API that occasionally returns a 500. Currently the agent surfaces the raw error to the user. What should it do instead?",
      options: ["A. Retry forever until it succeeds", "B. Return a structured error the agent can reason about, with a retryable flag, and degrade gracefully if it persists", "C. Hide the error and return an empty answer", "D. Switch to a different model"],
      answer: 1,
      explanation: "Structured errors with a retryable flag let the agent reason and degrade. Raw errors, infinite retries, and silent empties all hide the fault",
      domain: "Advanced Debugging and Incident Response"
    },
    {
      q: "You need to prove that an agent did what it claimed during a security review. What makes that possible?",
      options: ["A. The chat transcript", "B. Audit logging of security-relevant actions, tied to an agent identity, with least-privilege permissions", "C. A screenshot of the final output", "D. The model version number"],
      answer: 1,
      explanation: "Agent identity, least privilege, and audit logging of security-relevant actions are what make behavior provable after the fact",
      domain: "Runtime Guardrails and Production Security"
    },
    {
      q: "An agent fleet works on a monorepo. Agents increasingly produce changes that conflict with each other's in-flight work. What is the fix at fleet level?",
      options: ["A. Reduce the fleet to one agent", "B. Decompose by ownership and give each agent an isolated worktree, then sequence merges", "C. Increase each agent's timeout", "D. Have agents rebase continuously during work"],
      answer: 1,
      explanation: "Fan-out needs decomposition by ownership and isolation; merge strategy is part of the design, not an afterthought",
      domain: "Agent Fleet Operations for Software Delivery"
    },
    {
      q: "Retrieval returns the right documents, but the answer omits a qualifying clause that appears in the source. Where do you look?",
      options: ["A. The embedding model", "B. Chunking, which may have separated the clause from the claim, and the grounding instructions", "C. The rate limit", "D. The reranker's score threshold only"],
      answer: 1,
      explanation: "Correct retrieval with a lost qualifier is a chunking and grounding failure, diagnosed by stage rather than blamed on search",
      domain: "Production Integration, Reliability, and Knowledge Grounding"
    },
    {
      q: "An operator needs to change an agent's standing instructions part-way through a long conversation without discarding the prompt cache that makes each turn affordable. Where should the change go?",
      options: ["A. Rewritten into the system prompt, since that is where standing instructions belong", "B. Appended after the cached prefix, so the cached portion is untouched and only what follows it is new", "C. Applied by restarting the conversation with the new instructions", "D. Inserted before the earliest cached content so it takes precedence"],
      answer: 1,
      explanation: "A cache is keyed on an unchanged prefix, so edits made ahead of it invalidate everything after; appending keeps the prefix and its saving intact",
      domain: "Advanced Agent Architecture and Orchestration"
    },
    {
      q: "A long-running agent must survive a deployment that restarts its process mid-task. What property makes that safe?",
      options: ["A. A retry wrapper around the whole task", "B. Checkpointed state with resumability, so the task restarts from its last durable point", "C. A longer request timeout", "D. Running the agent on a dedicated host"],
      answer: 1,
      explanation: "Durable execution means checkpointing and resumability. A retry restarts the whole task; a longer timeout does not survive a restart",
      domain: "Advanced Agent Architecture and Orchestration"
    },
    {
      q: "A supervisor dispatches an unbounded number of workers depending on what it finds, and a single request occasionally costs a hundred times the median. What is the right control?",
      options: ["A. A smaller model for the workers", "B. A budget for the whole request, in workers and in tokens, that the supervisor spends against and that stops dispatch when exhausted", "C. A per-worker timeout", "D. An alert when a request becomes expensive"],
      answer: 1,
      explanation: "The variance comes from fan-out the supervisor decides at runtime, so the bound has to sit on the request as a whole rather than on any one worker",
      domain: "Advanced Agent Architecture and Orchestration"
    },
    {
      q: "Your agent can browse the web and read a private customer database. Security asks what single change most reduces exfiltration risk.",
      options: ["A. Disabling the browser tool during business hours", "B. Removing the agent's outbound communication path, or separating browsing and database access into agents that cannot both act", "C. Instructing the agent not to combine the two", "D. Logging all database reads"],
      answer: 1,
      explanation: "Private data, untrusted input and an egress path is the dangerous combination; breaking it structurally beats instructing against it",
      domain: "Runtime Guardrails and Production Security"
    },
    {
      q: "Latency is fine at the median and terrible at p99, and the slow requests all involve the same tool chain. What does this suggest?",
      options: ["A. The model is inconsistent", "B. A tail-latency problem concentrated in a cohort, which sampling by cohort will expose and parallelization or caching may fix", "C. Network congestion affecting all traffic", "D. The context window is too small"],
      answer: 1,
      explanation: "A tail concentrated in one cohort is found by segmenting, not by averages, and is addressed where that cohort's work is done",
      domain: "Observability and Production Monitoring"
    },
    {
      q: "Prompt caching is configured and the prompt is unchanged, yet per-request cost matches the uncached figure. Which instrumentation settles what is happening?",
      options: ["A. End-to-end latency per request", "B. The cache read and write token counts reported with each response, compared against what the prefix should be reusing", "C. The error rate by status code", "D. Total spend by day"],
      answer: 1,
      explanation: "Cache behavior is reported per response in its own token counts; cost and latency show the symptom without saying whether the prefix is being matched at all",
      domain: "Observability and Production Monitoring"
    },
  ]
};

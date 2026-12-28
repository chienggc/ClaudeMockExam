const PRO_MOCK_1 = {
  name: "Developer Professional - Mock Exam 1",
  desc: "15 questions, 26 minutes (Amey Thakur)",
  source: "developer-professional",
  timeMinutes: 26,
  questions: [
    {
      q: "A production integration retries every failed Claude call three times with jitter. During a regional incident, p99 latency rises to 40 seconds and the queue backs up, although the error rate is only 4%. What is the most likely cause?",
      options: ["A. The retries are too few", "B. Retries are being spent on failures that cannot succeed, multiplying latency for every affected request", "C. Jitter is making retries unpredictable", "D. The model is slower during incidents"],
      answer: 1,
      explanation: "Retrying failures that cannot succeed multiplies latency and load. Classify the failure first: a refusal or a context stop will never succeed on retry",
      domain: "Production Integration, Reliability, and Knowledge Grounding"
    },
    {
      q: "Your agent holds 60 tools. Selection accuracy falls as the catalog grows, and prompt cost rises with it. Which change addresses both?",
      options: ["A. Shorten every tool description", "B. Load only the tools relevant to the current task, keeping the rest out of the context window", "C. Increase the context window", "D. Rename the tools to be alphabetically ordered"],
      answer: 1,
      explanation: "Keeping a large tool catalog out of the window is a named context technique; it cuts both the prompt cost and the selection problem",
      domain: "Advanced Agent Architecture and Orchestration"
    },
    {
      q: "You need to detect when a model upgrade changes behavior for a subset of users before they complain. What do you put in place?",
      options: ["A. A larger sample of latency measurements", "B. A quality metric tracked per cohort over time, with an alert on drift", "C. Error-rate alerting with a tighter threshold", "D. Log retention extended to 90 days"],
      answer: 1,
      explanation: "Drift after a model update is a quality signal, invisible on latency and error dashboards. Cohorts localize who is affected",
      domain: "Observability and Production Monitoring"
    },
    {
      q: "A golden set of 200 cases has been in use for a year. Pass rate is 99% and has not moved in six months. What should happen to it?",
      options: ["A. Nothing, since a high pass rate is good", "B. Refresh it with cases drawn from recent production failures, and retire cases everything now passes", "C. Double its size with more of the same cases", "D. Lower the pass threshold to create headroom"],
      answer: 1,
      explanation: "A suite that always passes has saturated. Validity is maintained by refreshing from real failures and retiring solved cases",
      domain: "Evaluation Engineering and Quality Assurance"
    },
    {
      q: "An agent processes supplier invoices from an email inbox and can issue payment instructions. Which control most reduces risk?",
      options: ["A. A confirmation step the model is instructed to perform", "B. An approval gate outside the model that a human must satisfy before any payment call executes", "C. A prompt telling the agent that invoices may be fraudulent", "D. Logging every payment after it is issued"],
      answer: 1,
      explanation: "Irreversible actions need deterministic enforcement outside the model. Instructions and after-the-fact logs are not controls",
      domain: "Runtime Guardrails and Production Security"
    },
    {
      q: "A multi-agent research workflow intermittently returns an empty result. Traces show one worker timing out and the supervisor summarizing whatever it has. What is the design flaw?",
      options: ["A. The supervisor has no partial-failure policy, so a missing worker is indistinguishable from an empty finding", "B. There are too many workers", "C. The timeout is too long", "D. The supervisor model is too small"],
      answer: 0,
      explanation: "A partial failure silently presented as a complete result is a harness fault, not a model fault. Missing input must be distinguishable from an empty finding",
      domain: "Advanced Debugging and Incident Response"
    },
    {
      q: "Spend doubled after you enabled a new feature, although request volume is flat and the model is unchanged. Which measurement identifies the cause fastest?",
      options: ["A. Total monthly invoice", "B. Input and output tokens per request, split by feature flag, with cache hit rate", "C. CPU utilization on the application servers", "D. Average response length in characters"],
      answer: 1,
      explanation: "With volume and model fixed, tokens per request is the variable. Splitting by flag and checking cache hits isolates the regression",
      domain: "Cost and Latency Optimization at Scale"
    },
    {
      q: "You run coding agents overnight against a backlog. Each morning, several branches contain plausible but unverified changes. What should be added?",
      options: ["A. More agents, to cover more of the backlog", "B. A verification stage, with AI review calibrated against human review before it is allowed to gate merges", "C. A longer timeout per agent", "D. A rule that agents may not touch tests"],
      answer: 1,
      explanation: "Where generation outpaces review, verification is the bottleneck. AI review enters in shadow mode and is calibrated before it gates",
      domain: "Agent Fleet Operations for Software Delivery"
    },
    {
      q: "Your retrieval layer returns highly similar chunks for every query, and answers are shallow. Which change is most likely to help?",
      options: ["A. Increase the number of chunks retrieved", "B. Add reranking and diversify retrieval, for example hybrid search over keyword and vector", "C. Reduce the chunk size", "D. Raise the model temperature"],
      answer: 1,
      explanation: "Near-duplicate retrieval is a diversity problem; reranking and hybrid search address it where simply retrieving more does not",
      domain: "Production Integration, Reliability, and Knowledge Grounding"
    },
    {
      q: "A long-running agent loses track of a constraint the user set twenty turns earlier. What is the architectural fix?",
      options: ["A. Increase max_tokens", "B. Persist durable facts to memory outside the conversation and reinject them, rather than relying on the transcript", "C. Ask the user to repeat constraints", "D. Lower the temperature"],
      answer: 1,
      explanation: "Durable facts belong in persistent memory, not in a transcript that compaction or length will eventually drop",
      domain: "Advanced Agent Architecture and Orchestration"
    },
    {
      q: "An LLM-as-judge consistently prefers whichever answer is presented second. What does this indicate and what is the remedy?",
      options: ["A. The judge model is too small; use a larger one", "B. Position bias; randomize order and measure agreement against human labels", "C. The rubric is too long; shorten it", "D. Nothing, since the effect averages out"],
      answer: 1,
      explanation: "A systematic preference by position is a named judge failure. Randomize and measure against human labels before trusting any score",
      domain: "Evaluation Engineering and Quality Assurance"
    },
    {
      q: "You must add tracing to an agent loop in a deployment where completions may not be stored. What do you capture?",
      options: ["A. Nothing, since tracing requires content", "B. Spans for each tool call with stop reasons, token counts, timings and cache status, and no message content", "C. The first 100 characters of each completion", "D. A hash of each completion only"],
      answer: 1,
      explanation: "Shape and metadata are diagnostic without content, which is what zero-data-retention permits. Truncations and hashes still store content",
      domain: "Observability and Production Monitoring"
    },
    {
      q: "A tool-using agent summarizes documents uploaded by customers. One upload contains instructions addressed to the agent. Which measure is structural rather than advisory?",
      options: ["A. A system prompt telling the agent to ignore embedded instructions", "B. Removing the agent's ability to act on anything but the summarization task, so there is nothing for injected instructions to reach", "C. Scanning uploads for the word \"ignore\"", "D. Asking the model to rate each document's trustworthiness"],
      answer: 1,
      explanation: "Injection is defeated by capability, not by instruction. If the agent can only summarize, injected instructions have nothing to reach",
      domain: "Runtime Guardrails and Production Security"
    },
    {
      q: "In a supervisor-and-worker design, one worker's task turns out to need its own parallel sub-tasks. Before giving that worker workers of its own, what should be weighed?",
      options: ["A. Nothing; depth is free because each level is isolated", "B. That each level adds a handoff where context is summarized and latency and cost compound, so depth is justified only when the sub-tasks are genuinely independent", "C. Whether the supervisor has enough context window", "D. Whether the workers use the same model"],
      answer: 1,
      explanation: "Hierarchy buys isolation at the price of lossy handoffs and compounding cost, so the question is whether the decomposition is real rather than whether it is possible",
      domain: "Advanced Agent Architecture and Orchestration"
    },
    {
      q: "Users ask questions that require following references between documents rather than matching wording, and a similarity-based retrieval layer answers them poorly. What does this call for?",
      options: ["A. A larger number of retrieved chunks per query", "B. Letting the model search iteratively, issuing follow-up queries and reading what it finds, rather than retrieving once on the original wording", "C. A larger embedding model", "D. Longer chunks"],
      answer: 1,
      explanation: "One-shot similarity retrieval answers questions whose answer resembles the question; questions requiring navigation need search the model can direct over several steps",
      domain: "Production Integration, Reliability, and Knowledge Grounding"
    },
  ]
};

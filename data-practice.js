const EXAM_PRACTICE = {
  name: "Practice Questions (50) — Architect Foundations",
  desc: "50 original practice questions across all 6 exam scenarios from the CLAUDE-CERTIFICATIONS repo",
  timeMinutes: 60,
  source: "architect",
  questions: [
    {
      num: 1,
      text: "Your support agent resolves most tickets but sometimes loops indefinitely, re-calling lookup_order on the same order. What is the correct structural fix?",
      options: [
        "Raise max_tokens so the loop has room to finish",
        "Remove the lookup_order tool",
        "Add explicit loop-termination conditions: cap tool iterations, detect repeated identical calls, and route to escalate_to_human when progress stalls",
        "Lower the temperature"
      ],
      answer: 2,
      domain: "Agentic Architecture & Orchestration",
      explanation: "Agent loops need engineered termination: iteration budgets, repeated-call detection, and an escalation path when the agent cannot progress. Token budget (A) delays the symptom, removing a needed tool (B) breaks resolution, and temperature (D) does not bound iteration."
    },
    {
      num: 2,
      text: "process_refund currently accepts any amount. Support policy caps agent-initiated refunds at $200; larger refunds need a human. Where does that rule belong?",
      options: [
        "In the system prompt, phrased firmly",
        "In the model's reasoning, since it reads the policy",
        "In quarterly staff training",
        "Enforced in the tool layer: the tool rejects amounts over the cap with a structured error, and a hook or the tool itself routes larger cases to escalation"
      ],
      answer: 3,
      domain: "Tool Design & MCP Integration",
      explanation: "Hard policy limits are enforced deterministically at the tool boundary, not requested of the model. Prompt phrasing (A) and model reasoning (B) are probabilistic where the requirement is absolute, and training (C) does not constrain the agent at all."
    },
    {
      num: 3,
      text: "Your coordinator delegates to search, analysis, and report subagents. Final reports cite sources that do not support their claims, though each subagent behaves sensibly alone. What is the most likely architectural cause?",
      options: [
        "Provenance is lost at handoffs: findings and their sources are not passed together in a structured form, so the report writer pairs claims with citations by guesswork",
        "The report subagent's model is too small",
        "The web is unreliable",
        "Too many subagents are running in parallel"
      ],
      answer: 0,
      domain: "Agentic Architecture & Orchestration",
      explanation: "In multi-agent pipelines, provenance survives only if the handoff format carries claim and source together. That failure mode produces exactly this symptom while every stage looks locally fine. Model size (B), source quality (C), and parallelism (D) do not explain correct facts paired with wrong citations."
    },
    {
      num: 4,
      text: "The analysis subagent returns 30,000-token document dumps to the coordinator, which then fails on context limits. What is the right fix?",
      options: [
        "Give the coordinator a bigger context window",
        "Have subagents return structured extracts, findings with citations and confidence, while full documents stay in the subagent's context or a scratchpad file",
        "Have the coordinator drop the oldest messages silently",
        "Run the analysis twice and keep the shorter answer"
      ],
      answer: 1,
      domain: "Context Management & Reliability",
      explanation: "Context isolation is the point of subagent delegation: raw bulk stays at the edge, distilled results travel. A larger window (A) postpones the failure, silent dropping (C) loses arbitrary information, and rerunning (D) changes nothing structural."
    },
    {
      num: 5,
      text: "Your monorepo has frontend and backend directories with different conventions, and one team-wide rule about commit style. Where does each piece of configuration belong?",
      options: [
        "Everything in one root CLAUDE.md",
        "Each engineer's personal user-level CLAUDE.md",
        "The commit rule in the project-level CLAUDE.md; the per-area conventions in path-scoped rules under .claude/rules/ that load only when matching files are touched",
        "A wiki page linked from the README"
      ],
      answer: 2,
      domain: "Claude Code Configuration & Workflows",
      explanation: "The hierarchy exists for exactly this: shared rules at project scope, conditional conventions path-scoped so context is spent only where relevant. One root file (A) loads everything everywhere, personal files (B) diverge per engineer, and a wiki (D) never reaches the model."
    },
    {
      num: 6,
      text: "Your CI job runs Claude Code to review pull requests, and the pipeline must parse the results mechanically. Which invocation is correct?",
      options: [
        "Interactive mode with a human copying the output into CI",
        "Plan mode, which is safer for automation",
        "A shell script that greps the human-readable transcript",
        "Non-interactive mode with -p, with --output-format json and a schema so the review arrives as machine-readable, validated output"
      ],
      answer: 3,
      domain: "Claude Code Configuration & Workflows",
      explanation: "Headless CI use is what -p with JSON output and a schema is for: deterministic invocation, parseable results. A human in the loop (A) is not CI, plan mode (B) is a review gate for interactive work rather than an output format, and grepping prose (C) breaks on the first wording change."
    },
    {
      num: 7,
      text: "The automated reviewer flags dozens of trivial style nits per pull request, and engineers have started ignoring it. Which change addresses the false-positive problem?",
      options: [
        "Define explicit review criteria in the prompt: what to flag, what to ignore, and a severity bar, with a few worked examples of in-scope and out-of-scope findings",
        "Run the review twice and post only findings that appear both times",
        "Cap the reviewer at three findings per pull request",
        "Route all findings to a channel nobody reads"
      ],
      answer: 0,
      domain: "Prompt Engineering & Structured Output",
      explanation: "Precision comes from explicit criteria and few-shot examples that draw the boundary between signal and noise. Double-running (B) filters randomness but not systematic nit-picking, an arbitrary cap (C) drops real findings on bad days, and (D) is surrender."
    },
    {
      num: 8,
      text: "Invoices sometimes lack a purchase-order number, and your extraction schema must handle that honestly while catching real misses. What is the right schema design?",
      options: [
        "Make every field required so nothing is missed",
        "Make purchase_order nullable, so absence is recorded as null, and validate that it is present whenever the document type requires it",
        "Make everything optional to avoid validation errors",
        "Have the model invent a plausible number when one is missing"
      ],
      answer: 1,
      domain: "Prompt Engineering & Structured Output",
      explanation: "Schema design encodes reality: genuinely optional data is nullable, and conditional requirements are validated downstream. All-required (A) forces fabrication or failure on legitimate documents, all-optional (C) blinds you to true misses, and invention (D) is data corruption."
    },
    {
      num: 9,
      text: "Your pipeline reports 98% field accuracy, measured on the documents the schema validated cleanly. An auditor calls the number misleading. Why?",
      options: [
        "Accuracy should be measured only on the hardest documents",
        "98% is below industry standard",
        "Validation-clean documents are a biased sample: the honest measure comes from a labeled sample drawn across all documents, including ones that failed or barely passed validation",
        "Field accuracy is not a real metric"
      ],
      answer: 2,
      domain: "Context Management & Reliability",
      explanation: "Measuring only where the system already succeeded inflates the estimate; calibration requires a labeled sample representative of the full input stream. Hardest-only (A) biases in the opposite direction, the standard claim (B) is invented, and (D) is false."
    },
    {
      num: 10,
      text: "Your codebase-exploration agent has get_file_contents, read_source, and fetch_file tools that all read files, and it frequently picks poorly among them. What is the correct fix?",
      options: [
        "Add a fourth, better file-reading tool",
        "Fine-tune the model on the tool list",
        "Randomize which tool the harness dispatches",
        "Consolidate to one file-reading tool, or give the survivors sharply differentiated descriptions that state exactly when each applies"
      ],
      answer: 3,
      domain: "Tool Design & MCP Integration",
      explanation: "Tool selection runs on descriptions; overlapping tools with vague descriptions produce dithering. Consolidation or sharp differentiation is the documented cure. Adding overlap (A) worsens it, fine-tuning (B) is disproportionate, and randomization (C) institutionalizes the confusion."
    },
    {
      num: 11,
      text: "A support workflow resolves tickets by looking up an account, checking entitlement, and drafting a reply, always in that order. Which architecture is correct?",
      options: [
        "A deterministic pipeline that calls the model at each defined step",
        "A single agent that decides each step at runtime",
        "Three agents that negotiate the order between them",
        "One prompt containing all three steps"
      ],
      answer: 0,
      domain: "Agentic Architecture & Orchestration",
      explanation: "A known, fixed sequence should be encoded rather than rediscovered on every run, which makes it cheaper, faster, and testable step by step. Runtime decisions (B, C) add nondeterminism for no gain, and one prompt (D) removes the checkpoints between steps."
    },
    {
      num: 12,
      text: "Your research system runs one agent that reads regulatory filings and drafts client summaries in the same context. The drafts have begun borrowing the filings' legal phrasing, and the agent re-reads filings it has already summarized. What is the strongest justification for splitting into subagents?",
      options: [
        "The task has many steps, and a step count this high is more than any single agent should be asked to carry in one context.",
        "Separate lines of work each need their own context, and mixing them degrades both, which is the isolation a subagent provides.",
        "Subagents are faster than a single agent, because the work is spread across several contexts that advance at the same time.",
        "The output must be assembled from several sections, and a subagent can own each section of the document that is finally produced."
      ],
      answer: 1,
      domain: "Agentic Architecture & Orchestration",
      explanation: "Subagents exist to isolate context, so the case for them is contamination between concerns rather than volume. Step count (A) and sectioned output (D) describe a workflow, which is a different shape, and delegation usually adds latency rather than removing it (C)."
    },
    {
      num: 13,
      text: "An agent loops between two tools without converging. What is the most appropriate first control?",
      options: [
        "Increase the context window so it can see more history",
        "Switch to a larger model",
        "Impose a step ceiling and define the terminating condition explicitly",
        "Remove one of the two tools"
      ],
      answer: 2,
      domain: "Agentic Architecture & Orchestration",
      explanation: "Non-termination is bounded by an explicit stop condition and a hard ceiling, which contains cost and makes the failure visible. More context (A) and a larger model (B) do not guarantee convergence, and removing a tool (D) may break the task."
    },
    {
      num: 14,
      text: "Four designs are proposed for an agent that manages developer environments. One calls two different models, one returns structured output, one runs for several minutes, and one deletes and recreates a workspace without pausing for confirmation. Which property most increases the operational risk?",
      options: [
        "It calls more than one model, so a change in either one alters the behavior of the run as a whole.",
        "It produces structured output, which commits the agent to a shape it may turn out not to be able to fill.",
        "It runs longer than a minute, which widens the window in which something can go wrong before anyone notices.",
        "It takes irreversible actions without a checkpoint, so a wrong decision cannot be undone once the agent has made it."
      ],
      answer: 3,
      domain: "Agentic Architecture & Orchestration",
      explanation: "Reversibility governs the cost of being wrong, which is the dominant risk in autonomous execution. Multiple models (A), structure (B), and duration (C) affect cost and complexity rather than blast radius."
    },
    {
      num: 15,
      text: "An agent provisioning cloud resources reaches a step whose result it cannot check: the billing API returns no confirmation that a quota increase was applied. How should it handle a step whose result it cannot verify?",
      options: [
        "Surface the unverifiable step for human confirmation before acting on it, since an unchecked result is where judgment is needed.",
        "Proceed, since the model is usually right and stopping at every uncertain step would make the agent too slow to be useful.",
        "Retry the step until two runs agree, treating agreement between attempts as evidence that the result is correct.",
        "Log the step and continue, so the run completes and the uncertainty is available afterwards for someone to review."
      ],
      answer: 0,
      domain: "Agentic Architecture & Orchestration",
      explanation: "An unverifiable result is exactly where human judgment belongs, before it is acted upon. Assuming correctness (B) and logging without stopping (D) both act on unchecked output, and agreement across runs (C) establishes consistency rather than truth."
    },
    {
      num: 16,
      text: "A team proposes an agent for a task where every input is well formed and every rule is known. What should the architect recommend?",
      options: [
        "An agent, for future flexibility",
        "A deterministic implementation, reserving model calls for the genuinely ambiguous parts",
        "An agent with a low step limit",
        "A multi-agent design for separation of concerns"
      ],
      answer: 1,
      domain: "Agentic Architecture & Orchestration",
      explanation: "Known rules over well-formed input are code, and using a model there buys nondeterminism at a price. Speculative flexibility (A), a constrained agent (C), and multiple agents (D) all keep the cost without the need."
    },
    {
      num: 17,
      text: "A headless Claude Code job in CI failed on one pull request last week and has not failed since. The team has the exit status and the diff it produced, but no way to tell which step went wrong. Which change most improves debuggability in production?",
      options: [
        "Reducing the number of tools the job may call, so that there are fewer paths a given run can take through the work.",
        "Using a single model for every step, so that the run's behavior stays consistent from one step to the next.",
        "Recording the inputs, tool calls, and outputs of each step as a trace, so that a run can be reconstructed after it has finished.",
        "Increasing the step limit, so that a run cut short before its conclusion has the room it needs to reach one."
      ],
      answer: 2,
      domain: "Agentic Architecture & Orchestration",
      explanation: "A per-step trace is what makes a nondeterministic run reconstructable after the fact. Fewer tools (A) and one model (B) simplify without explaining, and a higher ceiling (D) makes failures longer rather than clearer."
    },
    {
      num: 18,
      text: "A repository has conventions that apply to everyone: where tests live, how errors are wrapped, and which dependencies may be added. Each developer has told Claude Code these rules in their own words, and code review keeps surfacing differences. Where should the conventions be recorded?",
      options: [
        "In each developer's personal settings, so that the rules travel with the person who took the trouble to configure them.",
        "In the pull request template, so that they are in front of the author at the moment the work is submitted for review.",
        "In a pinned chat message, so that the team can find them quickly and revise them without any process overhead.",
        "In a CLAUDE.md committed to the repository, so that they are versioned, reviewable, and read as working context by everyone."
      ],
      answer: 3,
      domain: "Claude Code Configuration & Workflows",
      explanation: "Committed project memory is versioned, reviewable, and shared, which is what a team convention requires. Personal settings (A) do not propagate, and templates (B) and messages (C) are not read as working context."
    },
    {
      num: 19,
      text: "A team is deciding which of its tasks to move into a headless Claude Code job. The job will run on every pull request with nobody watching it. What distinguishes work that suits headless mode?",
      options: [
        "It is well defined and repeatable, so it can run unattended and its result needs no interpretation by the person who receives it.",
        "It is complex and needs close supervision, which is precisely why automating it saves the most human attention per run.",
        "It requires many tools, so the work benefits from the broad tool access a headless run can be granted without review.",
        "It produces a long output, which is easier to read in a CI log than in the scroll of an interactive session."
      ],
      answer: 0,
      domain: "Claude Code Configuration & Workflows",
      explanation: "Headless execution suits bounded, repeatable work where no one is watching. Supervision (B) argues for interactive use, and tool count (C) and output length (D) do not determine suitability."
    },
    {
      num: 20,
      text: "A skill and a subagent could both address a need. What decides between them?",
      options: [
        "Skills are always preferable",
        "Whether the need is reusable know-how or an isolated line of work with its own context",
        "Whether the task is long",
        "Whether the repository already has a CLAUDE.md"
      ],
      answer: 1,
      domain: "Claude Code Configuration & Workflows",
      explanation: "The two solve different problems: a skill packages reusable procedure, a subagent isolates context. A blanket preference (A), duration (C), and existing files (D) do not address that distinction."
    },
    {
      num: 21,
      text: "A team requires that a generated database migration is checked against the live schema before it can be committed. An instruction in project memory asks the model to run that check, and it usually does. The team wants the check to happen whether or not the model decides to run it. What is the correct use of a hook here?",
      options: [
        "To hold the instructions the model should follow whenever it works on migrations anywhere in this repository.",
        "To store the project context a migration task needs, so that the live schema is available to the model as it works.",
        "To enforce a deterministic action at a defined point, independently of what the model chooses to do on any given run.",
        "To define which model is used for migration work, so that the check is carried out by one capable of doing it well."
      ],
      answer: 2,
      domain: "Claude Code Configuration & Workflows",
      explanation: "Hooks run as code at fixed points, so they enforce rather than request. Instructions (A) and context (B) belong in project memory, and model choice (D) is configuration."
    },
    {
      num: 22,
      text: "Claude Code performs well for one engineer and inconsistently across the team. What is the most likely cause?",
      options: [
        "The others need more capable machines",
        "The repository is too large",
        "The others are using different terminals",
        "The working conventions live in one person's local setup rather than in the repository"
      ],
      answer: 3,
      domain: "Claude Code Configuration & Workflows",
      explanation: "Context that is not committed does not travel, which produces exactly this asymmetry. Hardware (A), repository size (B), and terminal choice (C) do not explain a difference in output quality."
    },
    {
      num: 23,
      text: "A pipeline requires output that always validates against a schema. What is the correct approach?",
      options: [
        "Declare the schema as a tool the model must call, and validate on receipt",
        "Ask for the schema in the prompt and validate afterwards",
        "Ask for JSON and repair malformed output in code",
        "Use a lower temperature"
      ],
      answer: 0,
      domain: "Prompt Engineering & Structured Output",
      explanation: "A declared schema makes the structure part of the contract rather than a request, and validation on receipt closes the loop. Prompt requests (B), downstream repair (C), and temperature (D) all leave the shape to chance."
    },
    {
      num: 24,
      text: "Extraction is accurate for common cases and fails on rare formats. What is the most effective response?",
      options: [
        "Raise the temperature to encourage flexibility",
        "Add examples covering the rare formats and define what to return when a field is absent",
        "Switch to a larger model",
        "Ask the model to try harder on unusual inputs"
      ],
      answer: 1,
      domain: "Prompt Engineering & Structured Output",
      explanation: "Rare cases fail because they are unspecified, and examples plus an explicit absent-field rule specify them. Temperature (A) adds variance, a larger model (C) is not aimed at the gap, and exhortation (D) is not a specification."
    },
    {
      num: 25,
      text: "Invoices in your pipeline sometimes carry no purchase-order number, because some suppliers never issue one. The schema has no way to say so, and downstream reconciliation treats those invoices identically to the ones where extraction failed outright. What should the schema define for a field the source document may not contain?",
      options: [
        "Nothing, since the model will simply omit the field when the document does not contain any value to put in it.",
        "A default value that looks plausible, so that every record comes out complete and can be matched by the steps downstream.",
        "An explicit representation for absence, so that a missing value is distinguishable from one that was never filled in.",
        "A free-text field for notes, so that the extractor can explain in words why the value could not be found in the document."
      ],
      answer: 2,
      domain: "Prompt Engineering & Structured Output",
      explanation: "Absence must be representable, or downstream code cannot tell a genuine gap from a failure. Silent omission (A) is ambiguous, plausible defaults (B) fabricate data, and a notes field (D) does not make the state machine-readable."
    },
    {
      num: 26,
      text: "An extraction job has run nightly for three months. Results from March and from June disagree on documents of the same kind, and nobody can establish whether the prompt, the schema, or the model version changed in between. Which practice most improves consistency across a long-running job?",
      options: [
        "Randomizing the order in which documents are processed, so that no systematic bias can build up over the course of a run.",
        "Increasing the output token limit, so that a record is never truncated partway through being written out.",
        "Running each document twice and comparing the results, so that a disagreement between the two attempts becomes visible.",
        "Fixing the prompt, the schema, and the model version, and recording them with the output, so that results stay comparable."
      ],
      answer: 3,
      domain: "Prompt Engineering & Structured Output",
      explanation: "Consistency requires that the things that shape output are pinned and recorded, so results remain comparable and reproducible. Ordering (A) is irrelevant, the token cap (B) affects length, and duplicate runs (C) measure variance without removing it."
    },
    {
      num: 27,
      text: "A prompt mixes the instruction, the data, and the output format in continuous prose. What is the first improvement?",
      options: [
        "Separate the sections so the instruction, the input, and the required format are distinguishable",
        "Shorten it",
        "Move it into the system prompt",
        "Add emphasis to the format requirement"
      ],
      answer: 0,
      domain: "Prompt Engineering & Structured Output",
      explanation: "Structure lets the model tell instruction from data, which is the most common source of confusion in long prompts. Shortening (B) may remove needed detail, relocation (C) does not clarify, and emphasis (D) does not separate."
    },
    {
      num: 28,
      text: "An agent that manages build pipelines has fourteen tools and regularly calls restart_build when the user asked for the build's logs. What is the strongest indicator that the tool surface needs redesign?",
      options: [
        "It contains more than ten tools, which is past the number a model can choose between with any reliability.",
        "The model regularly selects a tool that cannot accomplish the request, which means the descriptions do not separate them.",
        "The tools return JSON, so the model has to parse a structure before it can tell whether the call it made succeeded.",
        "The tools are implemented across several services, so their behavior varies in ways the model has no way to see."
      ],
      answer: 1,
      domain: "Tool Design & MCP Integration",
      explanation: "Repeated wrong selection is evidence that the tools are not distinguishable from their descriptions, which is a design fault. Tool count (A), return format (C), and implementation topology (D) are not themselves problems."
    },
    {
      num: 29,
      text: "Your support agent is being given a tool that closes a customer's account, which cannot be undone. The team wants assurance that it can only ever be called for the customer in the conversation, and only when the operator is entitled. How should the tool be designed?",
      options: [
        "With a description warning the model to be careful, and to call the tool only when closing the account is clearly what was intended.",
        "So that it requires more parameters, which makes closing an account a deliberate act rather than a casual one.",
        "So that authorization and confirmation are enforced outside the model, in the layer that actually executes the call.",
        "So that it is declared last among the tools, leaving the model to reach the safer alternatives before it arrives at this one."
      ],
      answer: 2,
      domain: "Tool Design & MCP Integration",
      explanation: "Irreversibility is controlled by the surrounding system, because a prompt-level warning is a request rather than a guarantee. Extra parameters (B) and ordering (D) do not constrain authority."
    },
    {
      num: 30,
      text: "A tool returns a large payload that consumes most of the context window. What is the right change?",
      options: [
        "Increase the context window",
        "Summarize the payload with a second model call",
        "Call the tool less often",
        "Return only what the task needs, with a way to request more detail"
      ],
      answer: 3,
      domain: "Tool Design & MCP Integration",
      explanation: "Tools should return task-relevant results rather than everything available, which keeps context for reasoning. A larger window (A) postpones the problem, a second call (B) adds cost and a failure point, and calling less often (C) does not change the payload."
    },
    {
      num: 31,
      text: "A team is writing the description for a tool that opens a pull request. The drafts variously name the implementation language, the service level, and the owning team. The description's only reader is the model deciding whether to call it. What belongs in it?",
      options: [
        "What the tool does, when to use it, and what its parameters mean, since those are the things the model's choice actually turns on.",
        "The implementation language and framework, so that the model knows what kind of system it is calling into.",
        "The service level agreement, so that the model can judge whether the call will return inside the time budget it has.",
        "The name of the team that owns it, so that the model can direct a failure to the people who are responsible for fixing it."
      ],
      answer: 0,
      domain: "Tool Design & MCP Integration",
      explanation: "The description is the model's selection guide, so it must answer purpose, applicability, and parameters. Implementation detail (B), service levels (C), and ownership (D) are irrelevant to the choice."
    },
    {
      num: 32,
      text: "A long agentic run degrades in quality as it proceeds. What is the most likely cause?",
      options: [
        "The model version changed mid-run",
        "Context has accumulated until relevant material competes with stale material",
        "The temperature was set too low",
        "The tools became slower"
      ],
      answer: 1,
      domain: "Context Management & Reliability",
      explanation: "Progressive degradation over a long run is the signature of context accumulation and drift. Versions do not change mid-run (A), low temperature (C) reduces variety rather than quality, and tool latency (D) does not affect correctness."
    },
    {
      num: 33,
      text: "A research run has been going for an hour and is approaching a compaction boundary. Two constraints were set at the start: one jurisdiction is out of scope, and only primary sources may be cited. What is the right way to carry that state across the boundary?",
      options: [
        "Rely on the model to remember what mattered, since both constraints were stated clearly at the very beginning of the run.",
        "Increase the context window so that compaction is never reached and the constraints are never put at risk.",
        "Write the decisions and constraints that must persist into an explicit summary that is carried forward past the boundary.",
        "Restart the task after compaction, so that the run begins again with both of the constraints freshly in context."
      ],
      answer: 2,
      domain: "Context Management & Reliability",
      explanation: "Persistence must be deliberate, because compaction is lossy by design. Relying on recall (A) is unreliable, a larger window (B) only delays the boundary, and restarting (D) discards the work."
    },
    {
      num: 34,
      text: "A pipeline extracts dosage figures from clinical documents and writes them into a system clinicians read directly. A wrong figure that looks well formed is the outcome to prevent. Which measure most improves reliability against silent error?",
      options: [
        "A larger model, which is wrong less often across the whole range of documents the pipeline is given to read.",
        "A longer prompt that spells out the extraction rules in more detail.",
        "More examples in the prompt, so that the model has closer precedents for the documents it is actually being asked about.",
        "A validation step that can reject output and trigger a defined fallback, so that a bad record is caught and handled rather than written."
      ],
      answer: 3,
      domain: "Context Management & Reliability",
      explanation: "Reliability against silent failure requires detection and a defined response, which is what validation with a fallback provides. Model size (A), prompt length (B), and examples (C) improve the average case without catching the bad one."
    },
    {
      num: 35,
      text: "A headless agent has run in CI for a month. The dashboard shows tokens consumed, mean response time, and tool calls per run, all stable. The team still cannot say whether the agent is doing its job, because two runs reported success on work a reviewer then rejected. What should be measured?",
      options: [
        "Task success against a defined criterion, plus the rate and the shape of the failures that occur when it does not succeed.",
        "Total tokens consumed, which is the clearest available signal of how much work the agent is getting through per run.",
        "Average response time, since a healthy agent completes the runs it is given inside a reasonably predictable window.",
        "The number of tool calls per run, which shows whether the agent is taking an efficient path through the work it is given."
      ],
      answer: 0,
      domain: "Context Management & Reliability",
      explanation: "Health is defined by whether the system accomplishes the task and how it fails when it does not. Tokens (B), latency (C), and call counts (D) are cost and behavior signals that say nothing about correctness."
    },
    {
      num: 36,
      text: "Your agent loop decides it is finished by checking whether Claude's reply contains a phrase such as \"I have resolved this\". Tickets occasionally end with a tool call left unexecuted. What is the correct loop control?",
      options: [
        "Add more completion phrases to the check so fewer are missed",
        "Continue while stop_reason is tool_use and stop when it is end_turn",
        "Cap the loop at five iterations and return whatever is there",
        "Ask Claude at each turn whether it considers the task complete"
      ],
      answer: 1,
      domain: "Agentic Architecture & Orchestration",
      explanation: "The API already states the turn's status, and the loop's job is to read it: tool_use means a tool was requested and must be executed and returned, end_turn means the turn is complete. Reading the prose for completion phrases infers a mechanical fact from natural language."
    },
    {
      num: 37,
      text: "Your coordinator's prompt tells it to delegate searches to a research subagent, but at run time it never spawns one and answers from its own context instead. The subagent is defined correctly. What should you check first?",
      options: [
        "Whether the coordinator's model is capable enough to delegate",
        "Whether the subagent's system prompt is too long",
        "Whether the coordinator's allowedTools includes Task",
        "Whether the subagent has been invoked recently enough to be cached"
      ],
      answer: 2,
      domain: "Agentic Architecture & Orchestration",
      explanation: "Spawning a subagent is a tool call, so the coordinator needs that tool available: without Task in allowedTools there is no mechanism to delegate with. Model capability (A) and prompt length (B) would degrade the delegation rather than remove it."
    },
    {
      num: 38,
      text: "A synthesis subagent is asked to write up findings from a prior analysis subagent. Its output is fluent but omits most of what the analysis found and invents connective detail. The analysis subagent's own output was complete and correct. What explains this?",
      options: [
        "The synthesis subagent needs a larger context window",
        "The analysis subagent's findings were never passed into the synthesis subagent's prompt, so it had nothing to work from",
        "Synthesis should be done by the coordinator rather than a subagent",
        "The two subagents should share one conversation history"
      ],
      answer: 1,
      domain: "Agentic Architecture & Orchestration",
      explanation: "Subagents run with isolated context and do not inherit the coordinator's history or each other's output, so anything a subagent must reason over has to appear in its own prompt. Given an instruction to synthesize and no findings, a fluent invention is the expected result."
    },
    {
      num: 39,
      text: "Six independent searches must run before synthesis. Each is self-contained and none depends on another's result. Your coordinator currently issues one Task call per turn and waits. What change makes this concurrent?",
      options: [
        "Reduce the six searches to three broader ones",
        "Emit all six Task calls in a single coordinator response",
        "Raise the coordinator's token budget so it can hold more at once",
        "Give each search subagent a shorter system prompt"
      ],
      answer: 1,
      domain: "Agentic Architecture & Orchestration",
      explanation: "Parallelism comes from the shape of the response: several Task calls emitted together are dispatched together, whereas one per turn serializes them however independent they are."
    },
    {
      num: 40,
      text: "Your agent must verify a customer's identity with get_customer before it may call process_refund. The system prompt says so clearly, and in the large majority of runs the agent complies. Audit finds a small number of refunds issued without prior verification. What is the right fix?",
      options: [
        "State the ordering requirement more emphatically and repeat it",
        "Add an example of the correct order to the prompt",
        "Block process_refund programmatically until get_customer has returned a verified customer ID",
        "Review refunds after the fact and reverse any that were unverified"
      ],
      answer: 2,
      domain: "Agentic Architecture & Orchestration",
      explanation: "A prompt instruction is guidance with a non-zero failure rate, and a financial operation gated on identity is exactly where that rate is unacceptable. A prerequisite enforced outside the model cannot be reasoned past."
    },
    {
      num: 41,
      text: "Asked to survey a broad topic, your coordinator splits it into eight narrow, precisely worded subtopics and delegates one to each subagent. Each subagent returns good material, but reviewers say the survey misses whole areas of the field. What is the flaw?",
      options: [
        "Eight subagents is too many for a coordinator to aggregate",
        "The subagents should have been given the same subtopic for redundancy",
        "Decomposition that narrow leaves the gaps between subtopics uncovered, and no subagent is responsible for noticing",
        "The subagents need access to each other's results"
      ],
      answer: 2,
      domain: "Agentic Architecture & Orchestration",
      explanation: "Partitioning a broad question into narrow slices makes each slice tractable and makes the spaces between them nobody's job. The remedy is a coordinator that evaluates the assembled result for gaps and re-delegates against them."
    },
    {
      num: 42,
      text: "Three backend MCP tools return dates in three different formats. Your agent reasons correctly about each in isolation but compares them wrongly when a ticket involves two systems. You would rather not change the backends. What is the appropriate place to fix it?",
      options: [
        "Describe each tool's date format in the system prompt and ask the model to convert",
        "Normalize the dates in a hook that intercepts tool results before they reach the model",
        "Add a separate conversion tool the model can call when it needs one",
        "Ask for dates in the output format and let the model infer the rest"
      ],
      answer: 1,
      domain: "Agentic Architecture & Orchestration",
      explanation: "Format reconciliation is deterministic work, and a hook on tool results does it the same way every time before the model ever sees the discrepancy. Describing the formats (A) asks the model to perform a conversion, which is the step that is failing."
    },
    {
      num: 43,
      text: "When your agent escalates a dispute to a human, the handoff is a short free-text summary. Agents receiving them repeatedly re-ask the customer for details the agent already had. What should the handoff carry?",
      options: [
        "A transcript of the entire conversation, so nothing is lost",
        "A structured payload with the customer's details, the root cause established so far, and the recommended action",
        "A confidence score for the agent's own diagnosis",
        "A link to the agent's trace for the human to read"
      ],
      answer: 1,
      domain: "Agentic Architecture & Orchestration",
      explanation: "The receiving human needs what was established and what is proposed, in named fields they can act on without reconstructing it. A full transcript (A) and a trace link (D) hand over raw material and leave reconstruction to be done again."
    },
    {
      num: 44,
      text: "A tool that creates an order may be retried by the agent after a timeout, and duplicate orders have appeared. What belongs in the tool's contract?",
      options: [
        "A longer timeout",
        "An idempotency key supplied by the caller, so a retry with the same key returns the original result instead of creating a second order",
        "A check that no similar order exists",
        "Instructions telling the agent not to retry"
      ],
      answer: 1,
      domain: "Tool Design & MCP Integration",
      explanation: "Retries are a property of agents and of networks, so a tool with side effects has to be safe to call twice. A key the caller provides lets the service recognize the repeat and return the first outcome."
    },
    {
      num: 45,
      text: "A repeated multi-step review procedure should be available to the whole team as a single invocation. What is the right mechanism?",
      options: [
        "A shared document describing the steps",
        "A longer CLAUDE.md",
        "A saved chat transcript",
        "A custom slash command or skill committed to the repository"
      ],
      answer: 3,
      domain: "Claude Code Configuration & Workflows",
      explanation: "Repeatable team procedures belong in committed commands or skills, not prose."
    },
    {
      num: 46,
      text: "Subagents return full source documents to the coordinator, which then exceeds its context limit. What is the correct design change?",
      options: [
        "Have subagents return structured findings with citations while raw sources stay at the edge or in a scratchpad",
        "Give the coordinator a larger model",
        "Reduce the number of subagents to one",
        "Truncate each document to its first page"
      ],
      answer: 0,
      domain: "Context Management & Reliability",
      explanation: "Delegation exists to keep bulk at the edge and move distilled results."
    },
    {
      num: 47,
      text: "Final reports attribute claims to the wrong sources even though each subagent is individually accurate. What is the likely cause?",
      options: [
        "The synthesis model is too small",
        "The handoff format does not carry claim and source together, so provenance is lost between stages",
        "The search subagent returns too many results",
        "Reports are generated before analysis completes"
      ],
      answer: 1,
      domain: "Context Management & Reliability",
      explanation: "Provenance survives handoffs only when the format carries claim and source together."
    },
    {
      num: 48,
      text: "A subagent fails permanently on one source. What should the coordinator receive?",
      options: [
        "Nothing, so the report proceeds",
        "A silent retry loop until it succeeds",
        "A propagated error with enough context to decide between retry, exclusion with a noted gap, or abort",
        "A generic failure flag with no detail"
      ],
      answer: 2,
      domain: "Context Management & Reliability",
      explanation: "Errors must propagate with enough context for the coordinator to choose a recovery path."
    },
    {
      num: 49,
      text: "Your team reports 97% accuracy measured only on records that passed validation. Why is that number misleading?",
      options: [
        "Accuracy should be measured per field, not per record",
        "97% is too low to report",
        "Validation and accuracy are unrelated",
        "It excludes the failures, so it measures where the system already succeeded rather than the true rate across all documents"
      ],
      answer: 3,
      domain: "Context Management & Reliability",
      explanation: "Measuring only validated records is a biased sample; calibration needs coverage of all documents."
    },
    {
      num: 50,
      text: "A reliability requirement says wrong output must never reach the user unnoticed. What does the design need?",
      options: [
        "A more capable model",
        "More examples in the prompt",
        "A detection step with a defined action when it fires",
        "A longer context window"
      ],
      answer: 2,
      domain: "Context Management & Reliability",
      explanation: "Preventing silent error requires detection plus a response. Capability (A), examples (B), and context (D) improve the average case without catching the bad one."
    }
  ]
};

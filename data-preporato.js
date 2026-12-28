const EXAM_PREPORATO = {
  "name": "CCDV-F Practice (Preporato)",
  "desc": "30 questions from preporato/claude-certification-guide",
  "source": "developer",
  "time": 60,
  "questions": [
    {
      "q": "A team wants an autonomous agent to convert CSV exports into a fixed JSON layout. The column mapping never changes. What is the best approach?",
      "options": [
        "A deterministic script, or one model call with a schema where a field needs interpretation",
        "An Agent SDK agent with file tools, so that it can read each export and write out the JSON",
        "A manager agent with three subagents that each convert a third of the columns",
        "An orchestration framework with a state graph that tracks each file's progress"
      ],
      "domain": "Agents and Workflows",
      "explanation": "Apply the four-question test: the task isn't complex, its path is fully known, and code can avoid errors cheaply, so autonomy only adds cost and unpredictability ({a}). {b}, {c} and {d} each add machinery the problem doesn't need.",
      "answer": 0
    },
    {
      "q": "Which TWO things does the Claude Agent SDK give you that you would otherwise build yourself in a custom loop? (Select TWO)",
      "options": [
        "The agent loop with built-in tools for files, shell commands and search",
        "Context management, plus hooks and permissions for deterministic control",
        "A hosted vector database for retrieval over your project's own documents",
        "Automatic fine-tuning of the model on your agent's traces",
        "A visual drag-and-drop designer for building the agent's workflow"
      ],
      "domain": "Agents and Workflows",
      "explanation": "The Agent SDK packages the same harness Claude Code runs on: the loop and built-in tools ({a}), plus context management, hooks, permissions and subagents ({b}). It doesn't host a vector database ({c}), fine-tune models ({d}) or provide a visual designer ({e}).",
      "selectTwo": true,
      "answers": [
        0,
        1
      ]
    },
    {
      "q": "A bank's agent must keep all code execution and data inside its own network for data-residency rules. A startup wants the fastest path to production. Which deployment fits each?",
      "options": [
        "Self-hosted for the bank, managed for the startup",
        "Managed for both",
        "Self-hosted for both",
        "Managed for the bank, self-hosted for the startup"
      ],
      "domain": "Agents and Workflows",
      "explanation": "Residency and custom-runtime requirements point to self-hosted execution, and speed to production points to a managed deployment where the provider runs the loop and the sandbox ({a}). {b} puts the bank's data outside its network. {c} slows the startup down for a requirement it doesn't have. {d} reverses both.",
      "answer": 0
    },
    {
      "q": "An agent must summarize 12 long PDFs independently, then write a comparison across them. The single-agent version runs out of context. What is the best design?",
      "options": [
        "Give each PDF to a parallel subagent with its own context, and compare their summaries in an orchestrator",
        "One agent reads all 12 PDFs in sequence in a single context, summarizing each one before moving to the next",
        "Raise `max_tokens` on the single agent so it has room for all twelve summaries and the comparison",
        "Twelve agents, one per PDF, that send their findings to each other directly and agree on the comparison"
      ],
      "domain": "Agents and Workflows",
      "explanation": "The summaries are independent subtasks, so isolated subagent contexts fit, and only compact reports return to the orchestrator ({a}). {b} is the design that already failed. `max_tokens` ({c}) limits output, and the problem is input. Agents talking to each other directly ({d}) remove the coordinator that merges results and isolates failures.",
      "answer": 0
    },
    {
      "q": "A coding agent built on the Claude Agent SDK must run the project's linter after every file edit. The system prompt says 'Always run the linter after you edit a file.' Traces show it skips the linter in about one run in ten, mostly late in long sessions. Which change makes the requirement hold?",
      "options": [
        "A hook that runs the linter after every edit tool call, so it runs as code, not at the model's discretion",
        "Repeat the instruction in capitals at the end of the system prompt, which is where the model reads it last",
        "Add few-shot examples to the prompt that show the agent running the linter after each edit",
        "Raise the effort level so the agent plans more carefully and follows its instructions more closely"
      ],
      "domain": "Agents and Workflows",
      "explanation": "A required action shouldn't depend on the model remembering it; a post-edit hook runs every time ({a}). Emphasis ({b}), examples ({c}) and more reasoning ({d}) all make the step more likely, and none makes it certain, which is what the requirement asks for.",
      "answer": 0
    },
    {
      "q": "A chatbot sends only the newest user message to the API on each turn. Users complain that it forgets what they said two messages earlier. What fixes this?",
      "options": [
        "Send the conversation history, alternating user and assistant turns, with every request",
        "Enable prompt caching, so the earlier turns of the conversation are remembered between requests",
        "Raise `max_tokens` so there is room in each response to refer back to earlier messages",
        "Switch to a model with a larger context window that can hold more of the conversation"
      ],
      "domain": "Applications and Integration",
      "explanation": "The Messages API is stateless: the history you send is the model's entire memory of the conversation ({a}). Caching ({b}) makes repeated prefixes cheaper and faster, and it only applies to content you actually send. `max_tokens` ({c}) limits output length. A larger window ({d}) is useless when the earlier turns are never included.",
      "answer": 0
    },
    {
      "q": "Which `stop_reason` tells you the response ended because it filled the model's context window, as opposed to hitting the `max_tokens` value you set?",
      "options": [
        "`model_context_window_exceeded`",
        "`max_tokens`",
        "`pause_turn`",
        "`end_turn`"
      ],
      "domain": "Applications and Integration",
      "explanation": "{a} means the response ran into the model's context window limit. {b} means it hit your own `max_tokens` cap. {c} means a server-side tool loop paused and should be continued, and {d} means Claude finished naturally. The first two both mean the output may be incomplete and shouldn't be parsed as a finished answer.",
      "answer": 0
    },
    {
      "q": "Which TWO problems does streaming solve? (Select TWO)",
      "options": [
        "Users waiting several seconds for the first words of a chat reply",
        "HTTP timeouts on requests with very large `max_tokens` values",
        "High token prices on long outputs, since streamed tokens are billed at a lower rate",
        "Answers that contain factual errors",
        "Rate-limit errors during traffic peaks"
      ],
      "domain": "Applications and Integration",
      "explanation": "Streaming sends tokens as they're generated, which shortens perceived latency ({a}) and keeps long-running requests alive instead of waiting on one large response ({b}). It doesn't change token pricing ({c}), accuracy ({d}) or rate limits ({e}).",
      "selectTwo": true,
      "answers": [
        0,
        1
      ]
    },
    {
      "q": "Your app sends a different subset of 30 tools on each request depending on the user's plan, and the order of the tool list varies between requests. The system prompt is identical every time, yet the cache hit rate is near zero. Why?",
      "options": [
        "Tools lead the cache prefix, so a changing tool list or order breaks it; send one stable, ordered list per plan",
        "The system prompt must be placed before the tools in the request, or the system prompt can't be cached at all",
        "Requests that include tool definitions can't be cached, so only the messages after them are stored",
        "The 5-minute cache lifetime is too short for this traffic and needs to move to the 1-hour option"
      ],
      "domain": "Applications and Integration",
      "explanation": "The cache is a prefix match in a fixed order (tools, then system, then messages), so a changing tool list breaks the prefix at its very start ({a}). The order of those sections isn't yours to choose ({b}), tools are cacheable ({c}), and a longer lifetime ({d}) doesn't help a prefix that never repeats.",
      "answer": 0
    },
    {
      "q": "Your batch job writes results to the database in the order they come back, pairing each with the input at the same position. Some records end up with another record's classification. Why?",
      "options": [
        "Results can come back in any order; match each one to its request by `custom_id`",
        "The batch expired before all of its requests finished, so later results shifted position",
        "Sampling makes the classifications non-deterministic, so some labels change between runs",
        "Results are only kept for 29 days, after which older records lose their labels"
      ],
      "domain": "Applications and Integration",
      "explanation": "Results aren't guaranteed to follow request order, which is why every request carries a `custom_id` ({a}). An expired batch ({b}) produces 'expired' results, which wouldn't swap labels between records. Non-determinism ({c}) can change a label but doesn't explain systematic mismatches. Retention ({d}) is unrelated.",
      "answer": 0
    },
    {
      "q": "A downstream parser broke after your model outputs changed format overnight. Nobody touched the code. Which TWO practices prevent this kind of silent change? (Select TWO)",
      "options": [
        "Pin a specific model version in production and upgrade on purpose after running evals",
        "Keep prompts under version control (or in a prompt registry) and run evals before changing them",
        "Always call the newest model alias, so production picks up every improvement automatically",
        "Edit prompts directly in production for speed, so that fixes reach users the same day",
        "Add retries around the parser"
      ],
      "domain": "Applications and Integration",
      "explanation": "Pinning ({a}) keeps model behavior fixed until you choose to move, and versioned prompts ({b}) make every behavior change reviewable and revertible. A floating alias ({c}) and direct production edits ({d}) are how silent changes happen. Retries ({e}) repeat the same broken output.",
      "selectTwo": true,
      "answers": [
        0,
        1
      ]
    },
    {
      "q": "Which files should hold a team's shared Claude Code permission rules (for example, allowing `Bash(npm run test *)`) and one developer's personal overrides for the same project?",
      "options": [
        "Committed `.claude/settings.json` for the team; gitignored `.claude/settings.local.json` for the developer",
        "`~/.claude/settings.json` for the team; the project's `.claude/settings.json` for the developer's own overrides",
        "`CLAUDE.md` for both, with the developer's overrides in a section at the end",
        "`.mcp.json` for the team, and `CLAUDE.local.md` in the project root for the developer"
      ],
      "domain": "Claude Code",
      "explanation": "The project settings file is shared through version control, and the local settings file holds personal overrides for that project without being committed ({a}). User-level settings ({b}) apply to one person across all projects. `CLAUDE.md` files ({c}, {d}) hold instructions, while permissions are enforced from settings files, and `.mcp.json` configures MCP servers.",
      "answer": 0
    },
    {
      "q": "A platform team has a proven Claude Code setup: a code-review Skill, a security-review subagent, a hook that blocks pushes to main, and an internal MCP server. Forty product teams in separate repositories should install it and receive updates. What is the best way to distribute it?",
      "options": [
        "A versioned plugin in an internal marketplace, so teams install it once and receive updates",
        "Copy the files into each repository's `.claude/` folder, so every team has its own setup",
        "Document the setup on the wiki and let each team rebuild it to suit its own repository",
        "Put the files in each developer's user-level `~/.claude/` folder through an onboarding script"
      ],
      "domain": "Claude Code",
      "explanation": "A plugin bundles skills, subagents, hooks and MCP servers as one installable unit with versions, and a marketplace handles distribution and updates ({a}). Copies in forty repositories ({b}) drift apart with every change. A wiki ({c}) depends on forty teams rebuilding it correctly. User-level folders ({d}) reach one machine at a time and nothing in the repository.",
      "answer": 0
    },
    {
      "q": "Your test suite checks that the model's summary exactly equals a stored 'golden' string, and the tests keep flaking. What is a better approach?",
      "options": [
        "Assert on structure and key facts (valid schema, required fields, must-have figures) or grade with a rubric",
        "Set temperature to 0 and keep exact string matching, since that makes the model's outputs fully deterministic",
        "Retry each test until the output matches the golden string, then record a pass",
        "Delete the flaky tests and rely on manual review of a few outputs before each release"
      ],
      "domain": "Eval, Testing, and Debugging",
      "explanation": "Sampled outputs vary between runs, so tests should check what matters about an output instead of its exact wording ({a}). Temperature 0 ({b}) is not a plan: the newest models reject sampling parameters with a 400, and where temperature 0 was accepted it reduced variation without guaranteeing identical text. Retrying until a pass ({c}) hides real regressions, and deleting tests ({d}) removes the safety net.",
      "answer": 0
    },
    {
      "q": "After you add a new tool named `get order status`, every request returns 400 `invalid_request_error`. What is the first move?",
      "options": [
        "Fix the request: tool names can't contain spaces, so rename it (for example, `get_order_status`)",
        "Retry with exponential backoff, since a newly added tool can take a few minutes to register",
        "Switch to a different model that supports more flexible tool names in its requests",
        "Rewrite the system prompt to explain the new tool and when the agent should call it"
      ],
      "domain": "Eval, Testing, and Debugging",
      "explanation": "A 400 is a client error caused by the request itself, and a tool name with spaces breaks the documented pattern `^[a-zA-Z0-9_-]{1,128}$` ({a}). Retries ({b}) repeat the same invalid request. The model ({c}) and the prompt ({d}) play no part in request validation.",
      "answer": 0
    },
    {
      "q": "A team grades chatbot replies with an LLM judge on a 1-5 helpfulness rubric. Compared with 200 human-labeled replies, the judge agrees with people on short replies but rates long replies about a point higher than they do. What should the team do before trusting the scores?",
      "options": [
        "Revise the rubric and judge prompt to score what matters regardless of length, then re-measure agreement",
        "Average the judge's scores with those of a second judge model, so that the length bias is diluted",
        "Switch the judge to a larger, more capable model and start using its scores in the release gate right away",
        "Replace the rubric with an exact-match comparison against stored reference answers"
      ],
      "domain": "Eval, Testing, and Debugging",
      "explanation": "The human labels expose a length bias, so the fix is a calibrated judge: change the rubric, then check agreement again ({a}). Averaging two judges ({b}) can average the same bias. A larger model ({c}) may still be biased, and skipping the re-measure means nobody knows. Exact match ({d}) can't grade helpfulness, because good replies vary in wording.",
      "answer": 0
    },
    {
      "q": "A team's monthly API bill doubled, and evals show quality is fine. Which TWO levers should they try before downgrading the model tier? (Select TWO)",
      "options": [
        "Trim context: drop stale tool outputs and history the model no longer needs",
        "Cache the stable prefix (tools and system prompt)",
        "Move all traffic to the fast tier today",
        "Send all traffic, live chat included, through the Batch API",
        "Raise `max_tokens` so fewer responses get cut off"
      ],
      "domain": "Model Selection and Optimization",
      "explanation": "Trimming ({a}) and caching ({b}) cut cost without touching the model, so they come before a tier change, which should only happen with eval evidence ({c}). Batch ({d}) fits only work nobody is waiting for. A higher `max_tokens` ({e}) can raise spend.",
      "selectTwo": true,
      "answers": [
        0,
        1
      ]
    },
    {
      "q": "A coding agent on a model that supports the effort parameter works well but runs slowly and uses many tokens on routine refactors. Evals show quality holds at a lower effort level for those tasks. What should change?",
      "options": [
        "Lower `output_config.effort` for routine refactors; keep a higher level for hard tasks",
        "Switch to a smaller model for every task without testing it, since refactors are simple",
        "Set `max_tokens` to 512 for every request so no response can run long",
        "Raise effort to `max` on every request so refactors finish in fewer turns"
      ],
      "domain": "Model Selection and Optimization",
      "explanation": "Effort controls how many tokens Claude spends across the whole response, thinking and tool calls included, without changing models, and the evals already show the lower level holds ({a}). {b} skips the evidence step. A hard cap ({c}) truncates work midway. Maximum effort ({d}) adds tokens and latency, the opposite of the goal.",
      "answer": 0
    },
    {
      "q": "A team runs its chatbot with adaptive thinking at high effort on every request, including one-line greetings. Latency and cost rose, with no measurable quality gain on those replies. What is the best response?",
      "options": [
        "Decide per workload: keep deeper reasoning where evals show gains, and route simple turns at low effort",
        "Disable thinking for the whole application, since it adds latency and cost to every single reply it sends",
        "Raise effort to `max` everywhere, so every turn gets the most careful answer possible",
        "Move to the most capable model, which answers simple turns quickly even at high effort"
      ],
      "domain": "Model Selection and Optimization",
      "explanation": "Reasoning buys accuracy on multi-step problems and costs output tokens and latency everywhere else, so depth is a per-workload choice backed by evals ({a}). {b} gives up the gains where they exist (and on some current models thinking can't be disabled at all). {c} and {d} spend more on replies that didn't need it.",
      "answer": 0
    },
    {
      "q": "An autocomplete feature must return short suggestions within a few hundred milliseconds, and the quality bar is modest. Which setup fits?",
      "options": [
        "A fast-tier (Haiku-class) model with streaming and a small `max_tokens`",
        "A top-tier model with extended thinking, so the suggestions are as good as possible",
        "The Batch API, which halves the cost of each suggestion request",
        "A balanced-tier model with `max_tokens` of 32,000"
      ],
      "domain": "Model Selection and Optimization",
      "explanation": "Latency-critical, high-volume, bounded tasks are the fast tier's case ({a}). {b} adds the most latency of all the options. Batch ({c}) is asynchronous. {d} misses the latency target, and a huge output budget is pointless for short suggestions.",
      "answer": 0
    },
    {
      "q": "You pass a 50-page contract and ask detailed questions about it. Answers sometimes miss relevant clauses. Which prompt structure follows Anthropic's long-context guidance?",
      "options": [
        "The contract first, in tags such as `<contract>`, then the instructions and question at the end",
        "The question first, so Claude knows what to look for, then the contract",
        "The question in the middle of the contract, next to the clauses it is about",
        "The contract twice, once before and once after the question, so that no clause in it is missed"
      ],
      "domain": "Prompt and Context Engineering",
      "explanation": "Anthropic recommends putting long documents at the top and the query at the end, and reports up to 30% better responses in tests with complex inputs; the tags keep the document separate from the instructions ({a}). {b} and {c} go against that guidance, and {d} doubles the cost and the noise. Asking Claude to quote the relevant clauses before answering also helps it focus.",
      "answer": 0
    },
    {
      "q": "Your code forced JSON output by prefilling the assistant turn with an opening brace. After moving to a newer model, requests with the prefilled last assistant turn return a 400 error. What is the recommended replacement?",
      "options": [
        "Structured outputs: put the JSON schema in `output_config.format` and drop the prefill",
        "Prefill with an opening square bracket instead, which the newer models still accept",
        "Add 'respond only in JSON' to the prompt and extract the first {...} block with a regex",
        "Stay on the older model permanently"
      ],
      "domain": "Prompt and Context Engineering",
      "explanation": "Starting with the Claude 4.6 models, a prefilled last assistant turn is rejected, and Anthropic's migration guidance for format control points to structured outputs ({a}). {b} is still a prefill. {c} goes back to probabilistic formatting with fragile parsing. {d} blocks every future upgrade.",
      "answer": 0
    },
    {
      "q": "Which TWO practices make a few-shot prompt for a tricky classification more reliable? (Select TWO)",
      "options": [
        "Two to four varied examples, including one the model should correctly reject",
        "Examples wrapped in tags such as `<example>`, clearly separated from the input to classify",
        "Fifty near-identical examples, so that the model sees the same pattern many times over",
        "Examples that all share the same label",
        "Examples that contradict the instructions, to test robustness"
      ],
      "domain": "Prompt and Context Engineering",
      "explanation": "A small, varied set with a negative case teaches the boundary ({a}), and clear separation keeps the model from mixing examples with the real input ({b}). Near-identical examples ({c}) and single-label sets ({d}) teach a narrow pattern. Contradictory examples ({e}) teach the model to ignore your instructions.",
      "selectTwo": true,
      "answers": [
        0,
        1
      ]
    },
    {
      "q": "A benefits assistant receives three HR policy documents in every request. When employees ask about benefits the policies don't mention, it still answers with confident specifics. Which request design fixes this?",
      "options": [
        "Use cited policy documents, require a cited passage per answer, and allow 'not covered in the policies'",
        "Add the whole company intranet to the context, so that far more of the employees' questions are covered",
        "Ask the model to add a confidence score to each answer, and show low-confidence answers with a warning",
        "Switch to structured outputs with a required `answer` field, so every reply has the same shape"
      ],
      "domain": "Prompt and Context Engineering",
      "explanation": "Grounding needs a source to cite and permission to say the answer isn't there ({a}). More context ({b}) moves the boundary without teaching the model to stop at it. A self-reported confidence score ({c}) isn't verification. A required `answer` field ({d}) forces an answer even when there isn't one, and citations can't be combined with structured outputs in one request.",
      "answer": 0
    },
    {
      "q": "A research agent reads web pages. One page hides text telling the agent to email the user's files to an outside address, and the agent has a `send_email` tool. Which TWO controls most directly reduce this risk? (Select TWO)",
      "options": [
        "Least-privilege tools: no `send_email` tool for the research agent, or human approval on outbound email",
        "A deterministic gate in code that blocks or holds any action sending data to an external address",
        "A system-prompt line telling the agent to ignore malicious instructions, as the only defense it relies on",
        "A larger model, which is better at spotting hidden instructions in web pages",
        "A lower effort level, so the agent carries out fewer multi-step instructions"
      ],
      "domain": "Security and Safety",
      "explanation": "Content the agent reads is an untrusted channel, so the strongest controls limit what an injected instruction can do: no dangerous capability ({a}) and a programmatic check on risky actions ({b}). A prompt instruction on its own ({c}) is probabilistic. Model size ({d}) and effort ({e}) aren't security controls.",
      "selectTwo": true,
      "answers": [
        0,
        1
      ]
    },
    {
      "q": "A developer put the production API key into a system-prompt template in the repository 'so the agent can call internal APIs.' Which TWO steps fix this? (Select TWO)",
      "options": [
        "Rotate the key, and store secrets in environment variables or a secret manager",
        "Have your tool code authenticate to the internal APIs, so the model never sees the credential",
        "Base64-encode the key in the template so it isn't readable in plain text",
        "Tell the model in the system prompt never to reveal the key to anyone who asks for it",
        "Move the key to the end of the prompt, where users are less likely to see it"
      ],
      "domain": "Security and Safety",
      "explanation": "A key in a repository and a prompt is already exposed, so it gets rotated and stored properly ({a}), and credentials belong in the code that executes tools, outside the model's context ({b}). Encoding ({c}) is trivially reversed, an instruction ({d}) is probabilistic, and moving the key ({e}) keeps it in the prompt.",
      "selectTwo": true,
      "answers": [
        0,
        1
      ]
    },
    {
      "q": "An internal HR assistant answers every employee's questions using one service account that can read all employee records. A junior employee asked about a colleague's salary and got an answer. What is the root fix?",
      "options": [
        "Run lookups with the calling user's identity and permissions, and log each call against that user",
        "Add a system-prompt rule, 'Never reveal salaries', and repeat it to the model at the start of every turn",
        "Remove salary data from the HR system that the assistant's service account can read",
        "Filter out any response that contains the word 'salary' before it reaches the employee"
      ],
      "domain": "Security and Safety",
      "explanation": "The shared over-privileged account erased per-user authorization and the audit trail, and acting as the caller restores both ({a}). {b} is a probabilistic patch. {c} breaks legitimate HR work. A keyword filter ({d}) is easy to get around and blocks legitimate answers.",
      "answer": 0
    },
    {
      "q": "Which statement about server-side tools such as web search is correct?",
      "options": [
        "They run on Anthropic's infrastructure, so your code doesn't execute them or return `tool_result` blocks",
        "Your application must implement and execute them, then return their results as `tool_result` blocks",
        "They're available only through MCP, so each one needs an MCP server configured for it",
        "They work only in the Batch API, because their results take longer to produce than a normal request allows"
      ],
      "domain": "Tools and MCP",
      "explanation": "Server tools execute on Anthropic's side, and their results come back inside the response ({a}). Client tools are the ones your code runs ({b}). Server tools are declared in the tools parameter like any other tool ({c}), and they work in regular requests ({d}).",
      "answer": 0
    },
    {
      "q": "Your company's quarterly-report procedure is 12 steps with templates and formatting rules. Teams want Claude to follow it in claude.ai, Claude Code and the API. No new external system is involved. Which mechanism fits?",
      "options": [
        "A Skill: packaged instructions and templates that load when the task matches",
        "A custom tool that returns the procedure's steps when Claude calls it",
        "An MCP server that serves the templates to Claude, claude.ai, and the API",
        "A fine-tuned model trained on the past quarterly reports and on their templates"
      ],
      "domain": "Tools and MCP",
      "explanation": "The need is know-how and workflow steps, which is what Skills package ({a}). Tools ({b}) and MCP servers ({c}) add actions or data access, and nothing here needs a new action or data source. Fine-tuning ({d}) is heavy machinery for a procedure that fits in a document.",
      "answer": 0
    },
    {
      "q": "An agent calls `create_shipment` with inputs that sometimes have the wrong type (weight as a string) or miss required fields, which breaks your handler. Which API feature addresses this at the source?",
      "options": [
        "`strict: true` on the tool definition, so tool inputs follow the `input_schema`",
        "A longer, more detailed tool description that explains each of the fields and its type",
        "`tool_choice` set to `auto`, so the model decides when to call the tool",
        "A higher effort level, so the model checks its tool inputs more carefully"
      ],
      "domain": "Tools and MCP",
      "explanation": "Strict tool use applies schema validation to the tool's inputs ({a}). A better description ({b}) helps the model pick and fill the tool and still guarantees nothing. `auto` ({c}) is the default and changes nothing. More effort ({d}) changes how much the model reasons and still can't guarantee types.",
      "answer": 0
    }
  ]
};

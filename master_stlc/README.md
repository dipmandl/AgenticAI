# Master STLC Claude Project

A reusable, project-agnostic **Software Testing Life Cycle (STLC)** automation system built on Claude Code. Drop it into any repository to take a Jira user story through requirement analysis, test planning, manual test generation, automation, execution, failure analysis, self-healing, defect logging, reporting and PR creation, with human approval gates at key points.

The design follows the master plan in [stlcplan.md](stlcplan.md). It does not hardcode any repository or test framework.

## Table of contents

1. [Key features](#key-features)
2. [Prerequisites](#prerequisites)
3. [Quick start](#quick-start)
4. [Pipeline flow](#pipeline-flow)
5. [Slash commands](#slash-commands)
6. [Agents](#agents)
7. [Approval gates and feedback](#approval-gates-and-feedback)
8. [Project structure](#project-structure)
9. [Artifacts](#artifacts)
10. [Configuration](#configuration)
11. [Integrations (Jira, Confluence, GitHub)](#integrations-jira-confluence-github)
12. [Hooks and scripts](#hooks-and-scripts)
13. [Reports and metrics](#reports-and-metrics)
14. [Memory](#memory)
15. [Safety rules](#safety-rules)
16. [Troubleshooting](#troubleshooting)
17. [Further documentation](#further-documentation)

## Key features

- **Orchestrated multi-agent pipeline**: one orchestrator delegates every phase to a dedicated sub-agent.
- **Resumable**: state is saved after every phase, and completed phases are skipped on resume.
- **Human-in-the-loop**: clarification, existing-functionality decision, test plan, framework and execution-scope gates.
- **Existing functionality analysis**: compare each acceptance criterion against implementation and test evidence before planning; show existing scope, gaps and uncertainty for a user decision.
- **Framework-agnostic automation**: pytest, behave, Playwright, Selenium, Cypress and API skills.
- **End-to-end traceability**: `REQ-NNN` to `TC-NNN` to automation to execution to defect.
- **Jira integration**: story pickup (assign and move to In Progress), per-phase subtasks, defect tickets.
- **Self-healing**: only for automation failures, with a bounded retry count.
- **Zero-token reporting**: the HTML report and metrics are produced by hooks, not by the model.
- **Learned team policies**: standing answers given at gates are stored and reused for future stories.

## Prerequisites

- [Claude Code](https://docs.anthropic.com/en/docs/claude-code) installed and authenticated
- Python 3.10 or later (the scripts use `X | None` type syntax)
- The `requests` package (`pip install requests`). Without it the Jira scripts silently skip.
- Git
- A Jira/Confluence account with an API token, and optionally a GitHub token for PR creation

## Quick start

1. **Create your credentials file.** Copy [.env.example](.env.example) to `.env` and fill in the values. `.env` is gitignored, so never commit it.

   | Variable | Description |
   |---|---|
   | `JIRA_URL` | `https://your-domain.atlassian.net` |
   | `JIRA_USERNAME` | Atlassian account email |
   | `JIRA_API_TOKEN` | [Atlassian API token](https://id.atlassian.com/manage-profile/security/api-tokens) |
   | `CONFLUENCE_URL` | Same as `JIRA_URL` for cloud accounts |
   | `CONFLUENCE_USERNAME` | Same as `JIRA_USERNAME` |
   | `CONFLUENCE_API_TOKEN` | Same token as Jira for cloud accounts |

2. **Set up MCP.** Run `/0-setup-mcp` inside Claude, then restart Claude Code. Run `claude` once in this project and approve the `atlassian` MCP server. Verify with `claude mcp list`.
3. **Start Claude from this folder.** Always run `claude` from `master_stlc/`. All `.claude/scripts/...` paths in the agents, hooks and permissions are relative to this directory.
4. **Run the pipeline** for a Jira story:

   ```text
   /1-stlc COD-9
   ```

5. **Answer the gates** when the pipeline pauses, then review the output under `artifacts/<story_id>/`.

## Pipeline flow

```text
 START  /1-stlc <JIRA-KEY>
   |
   v
 [Load memory]  -->  [Jira story pickup]  -->  [Assign story_id]
   |
   v
 [ 1] Repository discovery
   |
   v
 [ 2] Requirement analysis
   |
   v
 << GATE 1: Requirement clarification >>
   |
   v
 [ 2a] Existing functionality and test coverage
   |
   v
 << Existing functionality decision: reuse, plan gaps, or stop >>
   |
   v
 [ 3] Impact analysis
   |
   v
 [ 4] Test planning
   |
   v
 << GATE 2: Test plan approval >>
   |
   v
 [ 5] Manual test generation
   |
   v
 [ 6] Test review
   |
   v
 [ 7] Framework selection
   |
   v
 << GATE 3: Framework confirmation >>
   |
   v
 [ 8] Automation generation
   |
   v
 [ 9] Automation review
   |
   v
 << GATE 4: Execution scope >>
   |
   v
 [10] Execution
   |
   v
 [11] Failure analysis
   |
   +-- automation failures --> [12] Self-healing -----+
   |                                                   |
   +-- functional failures --> [13] Defect analysis ---+
   |                                                   |
   +-- no failures --------------------------------+   |
                                                   v   v
                                              [14] Reporting
                                                   |
                                                   v
                                         [15] PR generation
                                                   |
                                                   v
                                                 END
                                      (final state saved to
                                      artifacts/state/stlc-state.json)
```

Legend: `[ n ]` is a phase run by a sub-agent. `<< >>` is a human approval gate where the pipeline pauses.

| # | Phase | Agent | Primary artifact |
|---|---|---|---|
| 1 | Repository discovery | `2-repository-discovery-agent` | `discovery/repository-discovery.md` |
| 2 | Requirement analysis | `3-requirement-analysis-agent` | `requirements/requirement-analysis.md` |
| 2a | Existing functionality and test coverage | `3a-existing-functionality-agent` | `analysis/existing-functionality.md` |
| 3 | Impact analysis | `4-impact-analysis-agent` | `impact/impact-analysis.md` |
| 4 | Test planning | `5-test-planning-agent` | `test-plans/test-plan.md` |
| 5 | Manual test generation | `6-manual-test-generation-agent` | `test-cases/test-case-inventory.md` + feature files |
| 6 | Test review | `7-test-review-agent` | `test-cases/test-case-review.md` |
| 7 | Framework selection | `8-framework-selection-agent` | `framework/framework-selection.md` |
| 8 | Automation generation | `9-automation-generation-agent` | automation code + `traceability/traceability-matrix.md` |
| 9 | Automation review | `10-automation-review-agent` | `automation/automation-review.md` |
| 10 | Execution | `11-execution-agent` | `execution/execution-summary.md` |
| 11 | Failure analysis | `12-failure-analysis-agent` | `execution/failure-analysis.md` |
| 12 | Self-healing (conditional) | `13-self-healing-agent` | `self-healing/self-healing-report.md` |
| 13 | Defect analysis (conditional) | `14-defect-analysis-agent` | `defects/DEF-NNN.md` |
| 14 | Reporting | `15-reporting-agent` | `reports/final-stlc-report.md` + JSON |
| 15 | PR generation (conditional) | `16-pr-generation-agent` | `reports/pr-description.md` |

All artifact paths are relative to `artifacts/<story_id>/`.

**Before the phases run:**
1. **Memory bootstrap**: loads saved team policies from `.claude/memory/`.
2. **Jira pickup**: `jira-story-pickup.py` assigns the story to you, moves it to In Progress and registers it in `artifacts/story_registry.json`. A Jira failure logs a warning and never blocks the pipeline.
3. **Story ID**: read from `stlc-state.json` if resuming, otherwise assigned.

**Conditional phases**
- Self-healing runs only if `AUTOMATION_FAILURE` items were found.
- Defect analysis runs only for functional failures, and creates external tickets only if `create_external_defects: true`.
- PR generation creates a GitHub PR only if `create_pr: true`.

## Slash commands

| Command | Purpose |
|---|---|
| `/0-setup-mcp` | Install and verify the Atlassian MCP setup |
| `/1-stlc <story>` | Full pipeline, stopping at approval gates |
| `/2-stlc-plan <story>` | Planning only: discovery through test plan |
| `/3-stlc-automate` | Test generation and automation (requires an approved test plan) |
| `/4-stlc-run [scope]` | Execute, analyse failures and self-heal. Scope: `smoke`, `regression`, `impacted`, `all`, or TC-IDs |
| `/5-stlc-heal` | Re-run self-healing on `AUTOMATION_FAILURE` items |
| `/6-stlc-report` | Assemble the final report from existing artifacts (read-only) |

Commands run only when you type them explicitly. Pasting a user story into the chat will not start the pipeline.

## Agents

Defined in `.claude/agents/`, numbered in pipeline order. `1-stlc-orchestrator.md` is the coordinator; `3a` handles existing functionality and test coverage. Agents pass artifact **paths**, not content, to keep context small. Each agent declares its own `model:` in its frontmatter. The resolved model ID is recorded per phase in the state file.

Domain knowledge lives in `.claude/skills/` and is loaded on demand: `repository-analysis`, `requirements-analysis`, `impact-analysis`, `test-planning`, `gherkin`, `test-review`, `automation`, `execution`, `failure-analysis`, `self-healing`, `defect-management` and `reporting`. Framework-specific rules sit under `skills/automation/<framework>/`.

## Approval gates and feedback

| Gate | After | You confirm |
|---|---|---|
| 1 | Requirement analysis | Answers to open questions and ambiguities |
| Functionality decision | Existing-functionality analysis | Review evidence; choose existing tests, planning for gaps, or stop |
| 2 | Test planning | The test plan |
| 3 | Framework selection | The automation framework |
| 4 | Automation review | Which suites or tags to run |

- A plain approval ("yes", "proceed", "looks good") continues the pipeline.
- Any other response is treated as **feedback**. It is logged in `artifacts/<story_id>/feedback.md` as `OPEN`. The relevant agent is re-run for that scope only. The entry is then marked `RESOLVED` or `UNRESOLVED`. There is one re-run per feedback item, with no infinite loops.

## Project structure

```text
master_stlc/
├── README.md
├── CLAUDE.md                  # Always-loaded Claude instructions
├── stlcplan.md                # Master plan
├── .env / .env.example        # Credentials (.env is gitignored)
├── .claude/
│   ├── agents/                # 1-orchestrator + 2..16 phase agents
│   ├── commands/              # Slash commands 0..6
│   ├── config/                # stlc-config.yaml, frameworks.yaml, mcp_config.json
│   ├── hooks/                 # hooks.json + hook documentation
│   ├── memory/                # Saved team policies (shared via repo)
│   ├── scripts/               # Deterministic Python helpers and hooks
│   ├── skills/                # Reusable domain knowledge for agents
│   ├── templates/             # Markdown schemas for artifacts
│   ├── orchestrator.md
│   └── settings.json          # Hook wiring
├── artifacts/                 # All pipeline output (see below)
└── docs/                      # Architecture and hooks documentation
```

## Artifacts

```text
artifacts/
├── story_registry.json        # Jira story to subtask tracking
├── state/
│   └── stlc-state.json        # Resume state
└── <story_id>/                # e.g. CS-51
    ├── discovery/
    ├── requirements/
    ├── impact/
    ├── test-plans/
    ├── test-cases/
    ├── framework/
    ├── automation/
    ├── execution/
    ├── self-healing/
    ├── defects/
    ├── traceability/
    ├── metrics/
    ├── reports/               # final report, PR description, stlc-report.html
    ├── mcp-validation.md
    └── feedback.md
```

`stlc-state.json` tracks `story_id`, `pipeline_id`, `current_phase`, `completed_phases`, `failed_phases` and per-phase artifact paths and model IDs.

**Traceability:** every artifact links back through Requirement, Test Case, Automation, Execution and Defect. IDs (`REQ-NNN`, `TC-NNN`) are preserved from Gherkin tags through to test markers.

## Configuration

`.claude/config/stlc-config.yaml`:

```yaml
permissions:
  create_external_defects: true   # allow Jira/GitHub defect creation
  create_pr: true                 # allow PR creation
integrations:
  jira:
    enabled: true                 # fetch stories via MCP
  github:
    create_pr: true               # must match permissions.create_pr
execution:
  require_user_scope: true        # confirm scope before every run
  max_reruns: 2
  max_self_healing_iterations: 2
state:
  file: "artifacts/{story_id}/state/stlc-state.json"
  auto_resume: true
```

Other config: `frameworks.yaml` (supported frameworks) and `mcp_config.json` (MCP servers).

**Adding a framework:** add `.claude/skills/automation/<framework>/README.md` and register it in `frameworks.yaml`. No pipeline changes are needed.

## Integrations (Jira, Confluence, GitHub)

| Integration | Used for | Credentials |
|---|---|---|
| Atlassian MCP | Fetch stories, create defect tickets, publish reports to Confluence | `.env` (`JIRA_*`, `CONFLUENCE_*`) |
| GitHub MCP | Create the pull request | `GITHUB_TOKEN` |
| Jira REST (scripts) | Story pickup and phase subtasks | `.env` |

MCP connectivity is validated automatically before the first agent launches. If validation fails, the Agent tool is blocked until you fix it. The result is cached for one hour in `artifacts/.mcp-validated`. To check manually:

```bash
python .claude/scripts/validate-mcp.py
```

## Hooks and scripts

Hooks are wired in `.claude/settings.json`:

| Event | Script | Purpose |
|---|---|---|
| PreToolUse (Agent) | `pre-agent-check.py` | Validate MCP connectivity before an agent runs |
| PostToolUse (Agent) | `log-agent-model.py` | Record which model each agent used |
| Stop | `validate-artifacts.py` | Check traceability matrix, state file and artifact structure |
| Stop | `token-usage.py` | Compute per-phase and per-agent token usage |
| Stop | `html-report-generator.py` | Build the HTML report |

Other scripts in `.claude/scripts/`:

| Script | Purpose |
|---|---|
| `jira-story-pickup.py` | Assign the story, move it to In Progress, register it |
| `jira-phase-sync.py` | Create a Jira subtask per phase and mark it Done |
| `validate-mcp.py` | Check Jira and GitHub connectivity |

`jira-phase-sync.py` is invoked by the orchestrator after the discovery, requirements, impact, test-planning, manual-test, execution, reporting and defect phases. Other phases are ignored by design.

```bash
echo '{"tool_name":"Write","tool_input":{"file_path":"artifacts/COD-9/requirements/requirement-analysis.md","content":""}}' | python .claude/scripts/jira-phase-sync.py
```

See [docs/HOOKS-CONFIGURATION.md](docs/HOOKS-CONFIGURATION.md) and [docs/HOOKS-ACTIVE-CONFIGURATION.md](docs/HOOKS-ACTIVE-CONFIGURATION.md) for details.

## Reports and metrics

At the end of the pipeline, hooks generate:

- `artifacts/<story_id>/reports/final-stlc-report.md` and JSON
- `artifacts/<story_id>/metrics/agent-metrics.json`
- `artifacts/<story_id>/reports/stlc-report.html`: an interactive report with execution summary (pass/fail/xfail, pass rate), test group breakdown, defects, per-phase and per-agent token metrics, and environment details. It supports dark and light mode.

Regenerate manually:

```bash
python .claude/scripts/token-usage.py
python .claude/scripts/html-report-generator.py
```

## Memory

Standing policies stated at any gate are saved to `.claude/memory/` (indexed in `MEMORY.md`). Examples are "always treat whitespace-only strings as empty", "use pytest-bdd for BDD stories" and "skip smoke on feature branches". On later stories, matching clarification questions are answered automatically and skipped at Gate 1. Story-specific answers are not saved.

## Safety rules

These apply unless you explicitly override them:

- Never modify existing tests, automation or application code without permission.
- Never weaken an assertion or skip a failing test to get a green report.
- Never run destructive commands or install dependencies without approval.
- Self-healing is allowed only for `AUTOMATION_FAILURE`. It is not allowed for `APPLICATION_FAILURE`, `TEST_DATA_FAILURE` or `ENVIRONMENT_FAILURE`.
- No duplicate artifacts and no infinite retry loops.
- Never expose secrets. `.env` and `.mcp.json` are gitignored.

## Troubleshooting

| Symptom | Likely cause and fix |
|---|---|
| `python: can't open file '.claude/scripts/...'` or a permission prompt for a script | Claude was started from the wrong directory. Run `claude` from `master_stlc/`. |
| Agent tool blocked at start | MCP validation failed. Run `python .claude/scripts/validate-mcp.py` and check `.env`. |
| Atlassian shows `Pending approval` | Open `claude` in this project once and approve the server. |
| Jira steps silently do nothing | `requests` is not installed, or `.env` credentials are missing. |
| No Jira subtask for a phase | The phase is not in `PHASE_MAP`, or the artifact path does not match `artifacts/<KEY>-<n>/<phase>/<file>`. |
| Pipeline re-runs finished phases | Check `completed_phases` in `artifacts/state/stlc-state.json`. |

## Further documentation

- [CLAUDE.md](CLAUDE.md): instructions loaded by Claude
- [docs/architecture.md](docs/architecture.md): layers, artifact layout and configuration reference
- [docs/HOOKS-CONFIGURATION.md](docs/HOOKS-CONFIGURATION.md) and [docs/HOOKS-ACTIVE-CONFIGURATION.md](docs/HOOKS-ACTIVE-CONFIGURATION.md): hook setup
- [docs/ARCHITECTURE-COMPLIANCE-AUDIT.md](docs/ARCHITECTURE-COMPLIANCE-AUDIT.md): compliance audit
- [stlcplan.md](stlcplan.md): the master plan

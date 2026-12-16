---
description: Step 2 (slice): planning phases only — discovery through test plan. IMPORTANT: Invoke ONLY when the user explicitly types this slash command. NEVER auto-run because a message merely contains a user story or requirement text — in that case, ask the user whether they want to start the STLC pipeline.
---

# stlc-plan Command

## Purpose
Run only the planning phases of the STLC pipeline and stop before test generation.
Use this to review and approve the test plan before committing to test and automation creation.

## Phases executed
1. Repository Discovery → `artifacts/<story_id>/discovery/repository-discovery.md`
2. Requirement Analysis and clarification → `artifacts/<story_id>/requirements/requirement-analysis.md`
3. Existing functionality and test coverage → `artifacts/<story_id>/analysis/existing-functionality.md`; present the evidence and ask for the story-specific decision as defined by the orchestrator.
4. Impact Analysis → `artifacts/<story_id>/impact/impact-analysis.md`
5. Test Plan → `artifacts/<story_id>/test-plans/test-plan.md`

If the user chooses stop, end without planning. If they choose to run existing tests, record the choice and stop this planning-only command; execution requires a separate explicit execution command and scope confirmation. Plan only the user-selected gaps. Never treat approval to plan as approval to generate automation for unconfirmed functionality.

## Stops after
Test plan generation. Awaits user approval before proceeding.

## Usage
```
/2-stlc-plan <story or requirement text>
```

## Output
- Planning artifacts in `artifacts/`
- Summary of proposed test scenarios (positive, negative, boundary, regression)
- Prompt: "Approve this plan to continue with test generation?"

## Safety
- No test files created.
- No automation generated.
- No existing files modified.

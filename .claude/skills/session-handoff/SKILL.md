---
name: session-handoff
description: Condense the current session into a handoff document so work can continue in a brand-new chat with no lost context. Use when the user asks for a handoff, summary to continue later, "save context", "new chat", "wrap up the session", or when the conversation is getting long and work will continue elsewhere.
---

# Session Handoff

Produce a complete, accurate handoff so a fresh Claude session (with none of this
conversation's context) can pick up exactly where this one left off.

The output has two parts:
1. **`.claude/HANDOFF.md`** in the repo: the full, durable record (committed and pushed).
2. **A short "continue" prompt** in chat that the user pastes into the new session.

## Step 1: Gather facts (verify, don't recall)

Check the real state with commands instead of relying on memory of the conversation:

```bash
git status --short
git branch --show-current
git log --oneline -15
git remote -v
git log --oneline @{u}..HEAD 2>/dev/null   # unpushed commits
```

Also:
- Read the previous `.claude/HANDOFF.md` if it exists, and carry forward anything still relevant.
- Search the project for placeholders and open items, for example:
  `grep -rnE "TODO|FIXME|555-0123|placeholder" --exclude-dir=.git .`
- Review the task list (TaskList) if tasks were used this session.
- Scan the conversation for: the user's goals, decisions they made, things they asked
  you NOT to do, info they still owe you, and steps they must do themselves.

## Step 2: Write `.claude/HANDOFF.md`

Overwrite the file, keeping only the latest handoff. Use this structure and drop any
section that has nothing in it:

```markdown
# Session Handoff
_Last updated: YYYY-MM-DD_

## Project
One paragraph: what this is, who it's for, the tech stack, and where it lives
(repo, hosting, domain).

## Current status
What works right now, and what's live versus local only. Note the branch and whether
everything is pushed.

## Done this session
- Concrete, past-tense bullets. Name files where useful.

## Decisions & preferences
- Decisions made and WHY, plus the user's stated preferences and constraints. This
  section prevents a new session from re-arguing settled questions.

## Waiting on the user
- Information or actions only the user can provide, such as account steps, business
  details, approvals or credentials.

## Next steps
1. Ordered, actionable items the next session should do first.

## Placeholders / known issues
- Each placeholder with its file location and the real value needed.
- Bugs, quirks, and workarounds discovered.

## Environment & access notes
- How the repo is reached, the deploy flow, tool limitations hit this session
  (e.g. "no browser control in cloud sessions"), and commands that matter.

## Key files
- `path`: one-line purpose.
```

Writing rules:
- **Be specific.** Write "Phone number in `public/index.html` (8 places) is placeholder
  (843) 555-0123", not "update contact info".
- **Facts only.** Mark anything unconfirmed as _(unconfirmed)_.
- **Never include secrets:** no tokens, passwords, API keys or private keys. Note only
  that a credential exists and where it's configured.
- Keep personal details to what the work needs (e.g. a business phone number for the
  site is fine; don't copy unrelated personal info).
- Aim for something readable in under 2 minutes. Link to files instead of pasting
  large content.

## Step 3: Save it durably

Cloud containers are wiped, so the handoff must reach the remote:

```bash
git add .claude/HANDOFF.md
git commit -m "Update session handoff"
git push -u origin "$(git branch --show-current)"
```

Commit only the handoff file unless the user asked for other changes to be committed.
If there are other uncommitted changes, list them in the handoff under "Current status"
and tell the user. Don't commit them silently. If pushing fails, say so plainly and
show the handoff content in chat so it isn't lost.

Before pushing, make sure the handoff can't end up published on the live website. In
this repo, only `public/` is deployed, so `.claude/` is safe.

## Step 4: Give the user the continue prompt

End with a short message containing a fenced block the user can paste into a new chat:

```text
Continue work on <project> in repo <owner/repo>.
First read .claude/HANDOFF.md. It has the full context, decisions and next steps.
Then <the single most important next action>.
```

Also tell the user, in one or two lines, what the next session will do first and what
it's still waiting on from them.

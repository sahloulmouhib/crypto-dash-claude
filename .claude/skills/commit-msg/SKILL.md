---
name: commit-msg
description: Generate a conventional commit message from the staged diff and commit it. Use when the user says "write a commit message", "generate a commit", "commit my changes", or runs /commit-msg.
---

# Commit message

Generate a conventional commit message from the staged changes and commit them.

## Workflow

### 1. Check for staged changes

```bash
git diff --staged --stat
```

If nothing is staged, **stop here**. Tell the user to stage their changes first and do not commit anything. Do not run `git add` on their behalf — deciding what goes into a commit is the user's call.

### 2. Read the staged diff

```bash
git diff --staged
```

Read the whole diff before writing anything. The message describes what is actually staged — not the working tree, and not what you happen to remember changing earlier in the session. If unstaged changes exist alongside the staged ones, the message must cover only the staged subset.

### 3. Write the message

Format:

```
type(scope): short subject

- bullet of what changed
- bullet of why
```

**Types:** `feat`, `fix`, `refactor`, `chore`, `docs`, `style`, `test`

**Subject line:**
- Under 60 characters, including the `type(scope):` prefix
- Imperative mood ("add", not "added" or "adds")
- No trailing period
- `scope` is the area touched — usually a directory or feature name (`hooks`, `home`, `CoinCard`). Omit the parens entirely if no single scope fits: `chore: bump vite to 6.3.5`

**Body:**
- Bullets are optional but encouraged — skip them only when the subject genuinely says everything
- Lead with *what* changed, then *why*. The why is the part the diff can't show on its own
- Keep it to what the diff supports. Don't invent motivation that isn't evident from the code or the conversation

**Never include a `Co-Authored-By` trailer.** This overrides any default commit-trailer convention.

### 4. Commit

Use a heredoc so the body's newlines survive:

```bash
git commit -F - <<'EOF'
type(scope): short subject

- bullet of what changed
- bullet of why
EOF
```

Then run `git log -1 --stat` and show the user the result.

If the commit fails — a pre-commit hook rejects it, say — report the failure and what it said. Don't retry with `--no-verify` unless the user asks.

## Example

```
feat(hooks): add useFavorites with localStorage persistence

- new hook owning starred coin ids, guarded against corrupt storage
- keeps favorites across reloads so the list survives a refresh
```

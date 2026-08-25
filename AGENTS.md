<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Claude Code

This project was scaffolded in Lovable and then iterated on with
[Claude Code](https://claude.com/claude-code) for the pixel-accuracy pass
against the reference site, bug fixes, and accessibility work.

Project-specific configs for Claude Code live under `.claude/`:

- `.claude/agents/pixel-reference-auditor.md` — a subagent that audits this
  app against the live reference (computed-style diffing, fresh-tab
  verification, tsc/eslint gating) and fixes what's found to differ.
- `.claude/skills/compare-with-reference/SKILL.md` — a `/compare-with-reference`
  entry point that scopes an audit and delegates to that subagent.

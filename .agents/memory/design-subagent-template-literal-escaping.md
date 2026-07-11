---
name: Design subagent template-literal escaping bug
description: Generated TSX from a design subagent can contain literal backslash-escaped backticks in inline style objects, crashing the Vite/Babel parser.
---

When a DESIGN subagent writes inline style expressions like
`style={{ width: `${progress}%` }}`, the emitted file sometimes contains the template
literal backticks/`${}` escaped with literal backslashes — i.e. the file on disk has
`\`${progress}%\`` (backslash-backtick) instead of a real template literal. This is valid
inside a shell echo/heredoc but is a syntax error in actual TSX, and Vite's Babel parser
fails with `SyntaxError: Expecting Unicode escape sequence \uXXXX` pointing at the backtick.

**Why:** likely an artifact of how the subagent's tool-call layer serialized a template
literal containing `${}` into a shell-safe string, and the escaping leaked into the file
content instead of being stripped.

**How to apply:** if a freshly generated mockup component fails to load with this exact
Babel error, grep the file for `` \` `` (backslash-backtick) and replace with a real
backtick — don't assume the whole file is broken, it's usually one or two inline style
expressions using `${...}` for dynamic width/animation-delay.

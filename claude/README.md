# Claude (local launcher)

Your Claude web account is prompting for **Pro/Max** to use Claude Code. The easiest workaround is to run Claude Code with an **Anthropic API key**.

## Get an API key

- Create a key in the Claude Console: `https://platform.claude.com/`

## Run Claude Code (PowerShell)

From the repo root:

```powershell
.\claude\start-claude.ps1
```

- It will prompt for `ANTHROPIC_API_KEY` with hidden input.
- The key is **only set for that terminal session** and **is not saved**.

## Alternative (manual)

```powershell
$env:ANTHROPIC_API_KEY="sk-ant-...your_key..."
claude
```


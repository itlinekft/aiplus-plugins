# Security

This repository is a Claude plugin marketplace. It serves the plugins listed in `.claude-plugin/marketplace.json`; each
plugin is published here from its product's release step and is not edited by hand.

## What a plugin from here does on your computer

- Each plugin's own `README.md` says what it reads and writes, every network destination it calls, and what it
  downloads or runs. Where a plugin ships a `SECURITY.md` of its own, that file is the detailed account.
- The marketplace itself runs nothing. Claude reads `.claude-plugin/marketplace.json` and installs the plugin you choose.
- No plugin here carries a credential. A key or token you give a plugin stays in your own credential store or
  environment.

## What it does not protect against

- Anyone who can log in as you on your computer can read what you can read.
- What Claude reads to answer a question goes to Claude as part of the conversation.

<!-- aiplus:security-reporting v1 — the family section below is copied verbatim from the AI+ family template;
     do not edit it here. -->
## Reporting

Report a security problem privately to ITLine Kft., never in a public issue: security@itline.hu.
We acknowledge a report within 5 working days and fix or disclose it within
90 days. Supported versions: the latest minor only.

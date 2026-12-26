# Awesome BYOK AI Tools [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

**{{count}} AI apps and tools that run on your own API key.** Public code is checked again every night.

BYOK means "bring your own key". You connect your own key from OpenAI, Anthropic, Google, OpenRouter or another provider, and you pay that provider for what you use, often instead of one more AI subscription.

Giving an app your key takes some trust. So for every tool, this list says where your key is kept, where your requests go, and how we know.

"We" is [BYOAIK](https://www.byoaik.com), a directory of tools like these. There you can [search and filter them](https://www.byoaik.com/tools/), [compare two of them](https://www.byoaik.com/compare/), and see the proof behind each answer.

## Contents

{{contents}}

The names are the ones with the most GitHub stars. After the tables: [before you paste a key](#before-you-paste-a-key), and how to [add or correct a tool](#add-or-correct-a-tool).

## How to read the list

- **Key kept**: where the tool keeps your key. "Your device" is the app's own storage on your computer or phone. "Settings file" is a file or setting on your machine that the tool reads. "Your own setup" is the server or program that you run yourself.
- **Requests**: "Direct" means that they go straight from the tool to the AI provider, with nobody in between.
- **How we know**, with a link to the proof:
  - *Ran it*: we ran the tool with a made-up key and recorded where the key was sent.
  - *Read the code*: we found the lines in its public code that read or store the key.
  - *Its docs*: its own documentation says so. We have not confirmed it in the code.
  - *Vendor says*: the code is closed, so this is the vendor's word.
  - *Not confirmed*: taken from the project's public pages, so it may contain errors.

**Bold** marks an answer where the vendor gets your key or your requests. A tool is free and open source unless the small print under its name says otherwise; "own licence" means that the code is public but has terms of its own. None of this is a security audit.

{{tables}}

## Before you paste a key

1. **Make a new key for each app.** You can then switch one off without breaking the others.
2. **Set a spending limit** with the provider, so a mistake stays cheap.
3. **Prefer the shortest path.** A key kept on your device and requests that go straight to the provider involve the fewest people.
4. **Delete the key at the provider** when you stop using the app.

How to get a key: [OpenAI](https://www.byoaik.com/guides/openai-api-key/), [Claude](https://www.byoaik.com/guides/claude-api-key/), [Gemini](https://www.byoaik.com/guides/gemini-api-key/), [OpenRouter](https://www.byoaik.com/guides/openrouter-api-key/), [DeepSeek](https://www.byoaik.com/guides/deepseek-api-key/), [Mistral](https://www.byoaik.com/guides/mistral-api-key/) or [Grok](https://www.byoaik.com/guides/grok-api-key/). Some providers have [free API keys](https://www.byoaik.com/guides/free-ai-api-keys/).

Is your app not here? Some well-known apps do not take your own key: [see which ones](https://www.byoaik.com/answers/). And [local AI tools](https://www.byoaik.com/categories/local-ai-tools/) run a model on your own computer, so most of them need no key at all.

## Add or correct a tool

To add a tool, use the [form on BYOAIK](https://www.byoaik.com/submit/). If an entry is wrong, [open an issue](https://github.com/ShekharBhardwaj/awesome-byok-ai-tools/issues/new/choose) or press "Report a problem" on the tool's page. A confirmed mistake is corrected the same day.

Each group is in alphabetical order. A tool belongs here if:

- it runs on your own API key;
- it is looked after: its makers have not ended it, its repository is not archived, and it has had a commit in the past year;
- BYOAIK has no security warning on it.

## The data

The list is made from [BYOAIK's open dataset](https://www.byoaik.com/developers/), which you can download as JSON or CSV. It is checked for changes every day. Last changed on {{updated}}.

The list is licensed under [CC BY 4.0](LICENSE): use it for anything, with credit to BYOAIK.

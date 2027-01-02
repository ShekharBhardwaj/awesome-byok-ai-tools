# Awesome BYOK AI Tools [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

**423 AI apps and tools that run on your own API key.** Public code is checked again every night.

BYOK means "bring your own key". You connect your own key from OpenAI, Anthropic, Google, OpenRouter or another provider, and you pay that provider for what you use, often instead of one more AI subscription.

Giving an app your key takes some trust. So for every tool, this list says where your key is kept, where your requests go, and how we know.

"We" is [BYOAIK](https://www.byoaik.com), a directory of tools like these. There you can [search and filter them](https://www.byoaik.com/tools/), [compare two of them](https://www.byoaik.com/compare/), and see the proof behind each answer.

## Contents

- [Chat apps](#chat-apps): Open WebUI, NextChat, LobeChat
- [Coding assistants](#coding-assistants): OpenCode, OpenAI Codex CLI, Gemini CLI
- [Editor plugins](#editor-plugins): Copilot for Xcode, agent-shell, ProxyAI
- [Desktop assistants](#desktop-assistants): OpenClaw, Cherry Studio, Jan
- [Browser extensions](#browser-extensions): Nanobrowser, FluentRead, Read Frog
- [Writing](#writing): AFFiNE, AppFlowy AI, SiYuan
- [Productivity](#productivity): PowerToys Advanced Paste, Next AI Draw.io, Meetily
- [Voice and transcription](#voice-and-transcription): Handy, Buzz, pyVideoTrans
- [Research](#research): Crawl4AI, TrendRadar, Open Notebook
- [Documents and PDFs](#documents-and-pdfs): MarkItDown, RAGFlow, PrivateGPT
- [Knowledge and memory](#knowledge-and-memory): mem0, AnythingLLM, LightRAG
- [Images and video](#images-and-video): OpenMontage, Open Generative AI, Pixelle-Video
- [Learning](#learning): DeepTutor, OpenMAIC, Jupyter AI
- [Marketing](#marketing): Postiz, OpenShorts, TryPost
- [App builders](#app-builders): Open Design, screenshot-to-code, Open Lovable
- [Automation](#automation): n8n, MoneyPrinterTurbo, Browser Use
- [Agent frameworks](#agent-frameworks): Hermes Agent, AutoGPT, Dify
- [Prompts and evaluation](#prompts-and-evaluation): DSPy, promptfoo, Opik
- [Developer tools and gateways](#developer-tools-and-gateways): CC Switch, Pi, Strix
- [Self-hosted platforms](#self-hosted-platforms): LiteLLM, New API, xiaozhi-esp32-server
- [Team and company tools](#team-and-company-tools): Twenty CRM, Metabase, Chatwoot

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

## Chat apps

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [Airi](https://airi.moeru.ai/) | Self-hosted, you-owned AI companion with a VRM/Live2D avatar and real-time voice chat. | Your browser | Direct | [Ran it](https://www.byoaik.com/tools/airi/) |
| [BayesChat](https://bayeschat.xyz/)<br><sub>closed source, paid plans</sub> | AI chat app for iPhone and iPad that runs on your own key or on a model server of your own. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/bayeschat/) |
| [Besidka](https://besidka.com) | Open-source AI chat for seven providers on your own keys. Use the maker's free copy or run it on Cloudflare. | Your own setup, encrypted | Direct, if you run it yourself | [Read the code](https://www.byoaik.com/tools/besidka/) |
| [big-AGI](https://big-agi.com) | Multi-model AI workspace with Beam multi-model chat, personas, image and voice, on your own keys. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/big-agi/) |
| [chatgpt_telegram_bot (father-bot)](https://github.com/father-bot/chatgpt_telegram_bot) | A Telegram bot you host that talks to OpenAI or OpenRouter models using your own API keys. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/chatgpt-telegram-bot-father-bot/) |
| [ChatterUI](https://github.com/Vali-98/ChatterUI) | Open-source Android LLM frontend: run GGUF models on-device or connect with your own OpenAI, Claude or OpenRouter key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/chatterui/) |
| [Hugging Face Chat UI](https://huggingface.co/docs/chat-ui) | Open-source SvelteKit chat interface powering HuggingChat, self-hostable against any OpenAI-compatible endpoint with your own API key. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/hugging-face-chat-ui/) |
| [Kirara AI](https://kirara-docs.app.lss233.com/) | A chatbot framework that connects chat platforms such as WeChat, QQ and Telegram to LLMs you configure. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/kirara-ai/) |
| [LettuceAI](https://www.lettuceai.app) | Open-source character chat and roleplay app for phones and computers, on your own keys or local models. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/lettuceai/) |
| [LibreChat](https://www.librechat.ai/) | Open-source, self-hosted ChatGPT alternative unifying many AI providers with agents, MCP, and RAG. | Your own setup, encrypted | Direct | [Ran it](https://www.byoaik.com/tools/librechat/) |
| [LobeChat](https://lobehub.com/)<br><sub>own licence</sub> | Polished open-source AI chat UI/PWA with 40+ provider support, plugins, and multi-modal features. | Your own setup, encrypted | Direct | [Ran it](https://www.byoaik.com/tools/lobechat/) |
| [Maid](https://github.com/Mobile-Artificial-Intelligence/maid) | Free Android app for chatting with GGUF models entirely on-device, or remote providers using your own API key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/maid/) |
| [NextChat](https://nextchat.club/) | Light and fast, self-hostable AI chat UI where you bring your own provider keys. | Your browser | Direct, if you run it yourself | [Ran it](https://www.byoaik.com/tools/nextchat/) |
| [Open WebUI](https://openwebui.com/)<br><sub>own licence</sub> | Feature-rich, self-hosted web UI for LLMs with full bring-your-own-key support across OpenAI, Ollama, and any OpenAI-compatible provider. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/open-webui/) |
| [OpenClient](https://www.arturocarreterocalvo.com/openclient-llm/) | Free AI chat app for iPhone, iPad and Mac that connects to your own AI server or runs a model on the device. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/openclient/) |
| [Oriveo Community Edition](https://oriveoai.com) | Open-source AI chat app you run yourself, for web, iPhone and Android, with your own keys for 15 providers. | Your browser | Direct, if you run it yourself | [Read the code](https://www.byoaik.com/tools/oriveo/) |
| [Pal Chat](https://apps.apple.com/app/id6447545085)<br><sub>closed source, paid plans</sub> | iPhone and iPad chat app that runs on your own OpenAI, Anthropic, Gemini, Groq or OpenRouter key. | Not stated | Direct | [Vendor says](https://www.byoaik.com/tools/pal-chat/) |
| [Phở Chat](https://pho.chat)<br><sub>closed source, paid plans</sub> | Web chat for several AI models that links its answers to research papers, on your own API key. | **With the vendor**, encrypted | Vendor's pages disagree | [Vendor says](https://www.byoaik.com/tools/pho-chat/) |
| [RikkaHub](https://rikka-ai.com) | An Android chat app where you add your own LLM providers with a custom URL and API key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/rikkahub/) |
| [SillyTavern](https://sillytavern.app/) | Open-source self-hosted LLM frontend for power users and roleplay, BYOK to many backends. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/sillytavern/) |
| [TypingMind](https://www.typingmind.com/)<br><sub>closed source, one-time price</sub> | One-time-purchase power-user chat UI that wraps your own LLM provider keys. | Your browser | Direct | [Vendor says](https://www.byoaik.com/tools/typingmind/) |

<sub>[Back to contents](#contents)</sub>

## Coding assistants

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [aicommits](https://github.com/Nutlope/aicommits) | CLI that writes git commit messages with your own API key, a local model or a subscription login. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/aicommits/) |
| [Aider](https://aider.chat/) | AI pair programming in your terminal, editing code in your local git repo. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/aider/) |
| [avante.nvim](https://github.com/avante-corp/avante.nvim) | Use your Neovim like Cursor AI IDE, with diff-reviewed AI code edits. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/avante-nvim/) |
| [bolt.diy](https://stackblitz-labs.github.io/bolt.diy/) | Open-source in-browser full-stack app builder that runs on any LLM you wire up with your own key. | Your browser | Direct | [Ran it](https://www.byoaik.com/tools/bolt-diy/) |
| [Brood Agent](https://broodagent.com) | Group of coding agents for the Mac and Linux terminal that work together, on your own keys, a plan or a local model. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/brood-agent/) |
| [Capy](https://capy.ai)<br><sub>closed source, paid plans</sub> | Coding agent that works on your GitHub repositories in the cloud or on your computer, on your own API keys. | **With the vendor**, encrypted | **Through the vendor** | [Vendor says](https://www.byoaik.com/tools/capy/) |
| [Claude Code](https://code.claude.com/docs/en/overview)<br><sub>closed source</sub> | Anthropic's coding agent for the terminal, which runs on your own Anthropic API key or your cloud account. | Your device | Direct | [Ran it](https://www.byoaik.com/tools/claude-code/) |
| [Cline](https://cline.bot/) | Open-source autonomous coding agent for VS Code, JetBrains, and CLI with bring-your-own-key model support. | Your device | Direct | [Ran it](https://www.byoaik.com/tools/cline/) |
| [Code Puppy](https://github.com/mpfaffenberger/code_puppy) | Terminal coding agent built on Pydantic AI that runs on your own provider API keys. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/code-puppy/) |
| [CodeCompanion.nvim](https://github.com/olimorris/codecompanion.nvim) | AI coding assistant for Neovim, Vim style. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/codecompanion-nvim/) |
| [Codewhale](https://codewhale.net/) | Open-source Rust coding agent for terminal, web and desktop, on any model. | Your device | Direct | [Ran it](https://www.byoaik.com/tools/codewhale/) |
| [Cora Code](https://codecora.dev) | Command-line code review and code search that runs on your own key, a local model or your coding agent. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/cora-code/) |
| [CROCODE](https://crocode.tedeca.de)<br><sub>closed source, paid plans</sub> | Windows code editor with a built-in agent that runs free on your own key and any OpenAI-compatible endpoint. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/crocode/) |
| [Crush](https://github.com/charmbracelet/crush)<br><sub>own licence</sub> | Glamourous terminal-native agentic coding agent that works with any LLM via your own API key. | Your device | Direct | [Ran it](https://www.byoaik.com/tools/crush/) |
| [Cursor (now Grok Build)](https://cursor.com)<br><sub>closed source, paid plans</sub> | AI code editor, now called Grok Build, that takes your own provider key for chat models and relays it through its own servers. | It passes through the vendor's servers | **Through the vendor** | [Vendor says](https://www.byoaik.com/tools/cursor/) |
| [DeepCode](https://github.com/HKUDS/DeepCode) | A command line coding agent that works with a provider key, a custom endpoint or a local model. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/deepcode/) |
| [Gemini CLI](https://geminicli.com) | Google's open-source terminal agent, usable with your own Gemini API key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/gemini-cli/) |
| [GitHub Copilot (your own key)](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/use-your-own-api-keys)<br><sub>closed source, subscription</sub> | Run Copilot Chat and agents on your own provider API keys. | Not stated | Direct | [Vendor says](https://www.byoaik.com/tools/github-copilot/) |
| [gptel](https://github.com/karthink/gptel) | Simple, extensible LLM client for Emacs that works in any buffer. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/gptel/) |
| [Grok CLI](https://github.com/superagent-ai/grok-cli) | Terminal coding agent for the xAI Grok API that runs on your own Grok API key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/grok-cli/) |
| [Kilo Code](https://kilo.ai/code) | Open-source AI coding agent for VS Code, JetBrains, and CLI with zero-markup BYOK. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/kilo-code/) |
| [Kimi Code CLI](https://www.kimi.com/code/docs/) | Terminal coding agent that logs in with a Moonshot AI Open Platform API key or Kimi Code OAuth. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/kimi-code-cli/) |
| [Kode](https://github.com/shareAI-lab/Kode-CLI) | A command line coding agent that uses the Anthropic or OpenAI-compatible endpoints you configure. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/kode/) |
| [Letta](https://www.letta.com/agent) | Terminal agent with long-term memory. Runs against Letta Cloud by default, or locally with your own provider keys. | Your device | Direct, if you run it yourself | [Ran it](https://www.byoaik.com/tools/letta/) |
| [mini-swe-agent](https://mini-swe-agent.com) | A small command line coding agent that works with any model through litellm, using your own key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/mini-swe-agent/) |
| [Mistral Vibe](https://github.com/mistralai/mistral-vibe) | A minimal command line coding agent from Mistral that works with a Mistral account or API key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/mistral-vibe/) |
| [Nanocoder](https://docs.nanocollective.org/nanocoder) | Community-built terminal coding agent that runs on local models or your own provider API key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/nanocoder/) |
| [Neovate Code](https://neovateai.dev/) | Terminal coding agent installed from npm that runs on your own provider API key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/neovate-code/) |
| [Octofriend](https://github.com/synthetic-lab/octofriend) | Terminal coding assistant for any OpenAI-compatible or Anthropic API, using your own key or a local model. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/octofriend/) |
| [Open Interpreter](https://www.openinterpreter.com) | Open-source terminal coding agent, built on OpenAI's Codex and tuned for low-cost models, running on your own provider key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/open-interpreter/) |
| [OpenAI Codex CLI](https://developers.openai.com/codex/cli/) | Open-source terminal coding agent that edits files and runs commands in a sandbox. | Your device | Direct | [Ran it](https://www.byoaik.com/tools/openai-codex-cli/) |
| [OpenCode](https://opencode.ai) | Open-source, provider-agnostic AI coding agent built for the terminal. | Your device | Direct | [Ran it](https://www.byoaik.com/tools/opencode/) |
| [OpenHands](https://www.all-hands.dev) | Open-source autonomous AI software-engineering agent that runs on any LLM you supply. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/openhands/) |
| [PR-Agent](https://www.pr-agent.ai) | Open-source pull request reviewer that runs on your own model key from the command line or CI. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/pr-agent/) |
| [Refact](https://github.com/JegernOUTT/refact) | Open-source coding agent for VS Code, JetBrains and the terminal that runs on your own keys or local models. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/refact/) |
| [stagewise](https://ade.stagewise.io/) | Open-source desktop app that runs coding agents on the model keys you add. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/stagewise/) |
| [SWE-agent](https://swe-agent.com) | Princeton NLP's terminal coding agent that resolves GitHub issues using whichever LLM key you supply. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/swe-agent/) |
| [Tabnine](https://docs.tabnine.com/main)<br><sub>closed source, subscription</sub> | Coding assistant where an Enterprise administrator can connect the company's own model endpoints for chat and agents. | Not stated | Not stated | [Vendor says](https://www.byoaik.com/tools/tabnine/) |
| [Theia IDE](https://theia-ide.org) | Open source IDE for desktop and cloud with built-in AI agents that run on your own API key or local models. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/theia-ide/) |
| [Trae Agent](https://www.trae.ai/) | Command-line software engineering agent that runs on your own provider API key or a local Ollama model. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/trae-agent/) |
| [Void](https://voideditor.com) | Open-source desktop app for running coding agents side by side, on your own API keys or local models. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/void/) |
| [Wavefunction](https://www.wavefunction.si) | Coding agent for Mac and Linux that works on several tasks at once, on your own key, a ChatGPT plan or a local model. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/wavefunction/) |
| [Xcode](https://developer.apple.com/xcode/)<br><sub>closed source, free</sub> | Apple's development environment, which lets you add your own chat provider by URL or a local one by port. | Not stated | Not stated | [Vendor says](https://www.byoaik.com/tools/xcode/) |
| [Zed](https://zed.dev) | High-performance Rust code editor with a built-in AI agent that runs on your own provider API keys. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/zed/) |

<sub>[Back to contents](#contents)</sub>

## Editor plugins

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [agent-shell](https://github.com/xenodium/agent-shell) | Emacs interface for Claude Code, Codex, Gemini CLI and other AI agents, on your own API key, your plan or a local model. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/agent-shell/) |
| [chatgpt-shell](https://github.com/xenodium/chatgpt-shell) | Emacs shell for OpenAI, Anthropic, Ollama and more, with keys read by your own function. Superseded by its maker's agent-shell. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/chatgpt-shell/) |
| [CodeGPT](https://www.codegpt.co)<br><sub>closed source, paid plans</sub> | AI coding assistant for VS Code and JetBrains editors that runs on your own provider keys or a local model. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/codegpt/) |
| [Copilot for Xcode](https://github.com/intitni/CopilotForXcode) | Community Xcode extension adding chat and suggestions, with the ChatGPT path running on your own OpenAI key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/copilot-for-xcode/) |
| [Ellama](https://github.com/s-kostyaev/ellama) | Emacs AI assistant that defaults to a local Ollama model and takes your key for anything hosted. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/ellama/) |
| [JetBrains AI Assistant](https://www.jetbrains.com/ai/)<br><sub>closed source, paid plans</sub> | AI plugin for JetBrains IDEs with a documented own-key mode that needs no JetBrains AI subscription. | Not stated | Not stated | [Vendor says](https://www.byoaik.com/tools/jetbrains-ai-assistant/) |
| [llm.nvim](https://github.com/huggingface/llm.nvim) | Neovim ghost-text completion pointed at whatever endpoint you choose, including your own. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/llm-nvim/) |
| [minuet-ai.nvim](https://github.com/milanglacier/minuet-ai.nvim) | Neovim completion across a dozen providers, including a local Ollama with no key at all. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/minuet-ai-nvim/) |
| [OpenAI Completion (Sublime Text)](https://github.com/yaroslavyaroslav/OpenAI-sublime-text) | Sublime Text AI assistant where you paste your own OpenAI, Anthropic or Gemini key, or point it at local Ollama. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/openai-completion-sublime-text/) |
| [parrot.nvim](https://github.com/frankroeder/parrot.nvim) | Provider-agnostic Neovim chat and rewriting, with the key read from your environment or from a command you choose. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/parrot-nvim/) |
| [ProxyAI](https://www.tryproxy.io/) | Open-source JetBrains coding assistant, formerly CodeGPT, that runs on the provider key you paste into settings. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/proxyai/) |
| [Real Memory AI Agent](https://reallexi.io/projects/real-memory-ai-agent/)<br><sub>closed source, free</sub> | AI coding agent for VS Code, with browser and terminal versions, on your own key or a local model. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/real-memory-ai-agent/) |
| [vim-ai](https://github.com/madox2/vim-ai) | Vim and Neovim completion and editing driven by a key you keep in a file you control. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/vim-ai/) |

<sub>[Back to contents](#contents)</sub>

## Desktop assistants

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [5ire](https://5ire.app)<br><sub>own licence</sub> | Open source desktop AI assistant and MCP client that runs on your own provider API keys or local Ollama models. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/5ire/) |
| [Agent S](https://www.simular.ai) | A computer use agent that runs on Ollama local models or OpenRouter, available as a desktop app. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/agent-s/) |
| [AionUi](https://www.aionui.com) | Desktop workspace that runs command-line coding agents side by side and lets you team them up. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/aionui/) |
| [BoltAI](https://boltai.com)<br><sub>closed source, one-time price</sub> | Native Mac AI workspace for chat, agents and dictation that connects to providers with your own API key. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/boltai/) |
| [Chatbox](https://chatboxai.app/)<br><sub>paid plans</sub> | Cross-platform AI client for ChatGPT, Claude, Gemini, and local models with your own keys. | Your browser | Direct | [Read the code](https://www.byoaik.com/tools/chatbox/) |
| [ChatWise](https://chatwise.app)<br><sub>closed source, paid plans</sub> | Desktop AI chat app for macOS and Windows that connects to many LLM providers with your own API key. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/chatwise/) |
| [Cherry Studio](https://www.cherry-ai.com/) | All-in-one desktop AI client where you plug in your own provider keys for chat, agents, and 300+ assistants. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/cherry-studio/) |
| [Conduit](https://conduitllm.com) | Desktop app for chat, agents, research and documents that runs on your own key for dozens of providers. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/conduit/) |
| [DeepChat](https://deepchat.thinkinai.xyz/) | A desktop chat client for cloud model providers with your own keys, or local Ollama models. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/deepchat/) |
| [dusk bot](https://dusk.bot)<br><sub>own licence, paid plans</sub> | Chat app for a team of AI bots with their own memory and computer, on your AI plan, your own key or a local model. | Your device | Direct, if you run it yourself | [Read the code](https://www.byoaik.com/tools/dusk-bot/) |
| [Eigent](https://www.eigent.ai) | Open-source desktop app that runs a team of agents on your tasks, with your own or local models. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/eigent/) |
| [Jan](https://jan.ai/) | Open-source local-first desktop AI assistant that runs models offline or via your own cloud provider keys. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/jan/) |
| [LobsterAI](https://lobsterai.youdao.com) | Desktop AI agent for office and browser tasks that accepts your own API keys or local models. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/lobsterai/) |
| [Loopcut](https://loopcut.org)<br><sub>paid plans</sub> | AI agent built into Blender that does the technical work you describe, on your own key, a ChatGPT plan or a local model. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/loopcut/) |
| [LunaTranslator](https://lunatranslator.org/) | Windows visual novel translator that can translate with LLMs through your own API key or with offline engines. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/lunatranslator/) |
| [MindMac](https://mindmac.app)<br><sub>closed source, paid plans</sub> | Native macOS chat app for OpenAI, Claude, Gemini and local models that runs on your own API key. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/mindmac/) |
| [Msty](https://msty.ai)<br><sub>closed source, paid plans</sub> | Desktop AI studio where you plug in your own OpenAI, Anthropic, Gemini or OpenRouter key, or run local models. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/msty/) |
| [NEUROBOY](https://neuroboy.ai)<br><sub>closed source, paid plans</sub> | Workspace with its own small AI model for special fields, plus ChatGPT, Claude, Gemini and Grok on your own key. | Your browser | **Through the vendor** | [Vendor says](https://www.byoaik.com/tools/neuroboy/) |
| [Notchi (Lofi Lab)](https://notch.website/)<br><sub>one-time price</sub> | AI assistant in the Mac notch and menu bar that runs on your own provider keys, with a log of the requests it sends. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/notchi-lofi-lab/) |
| [Open Cowork](https://opencoworkai.github.io/open-cowork/) | One-click desktop agent app for Windows and macOS, keys supplied by you. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/open-cowork/) |
| [Open Vetta](https://www.openvetta.com) | Desktop agent for code, documents and data that runs on your own provider keys, with no account. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/open-vetta/) |
| [OpenClaw](https://openclaw.ai/) | Personal assistant running on your own hardware, reaching you through the chat apps you already use. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/openclaw/) |
| [Operit AI](https://operit.app) | An Android AI agent app that connects to your own provider key or local Ollama and LM Studio servers. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/operit-ai/) |
| [Orkas](https://orkas.ai)<br><sub>paid plans</sub> | Desktop app where a lead AI agent splits your work among specialist agents, on your own provider keys or a local model. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/orkas/) |
| [Osaurus](https://osaurus.ai) | macOS agent app that runs local models or connects to cloud providers with your own keys. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/osaurus/) |
| [Prefy](https://prefy.com)<br><sub>closed source, paid plans</sub> | Workspace where several AI agents share one memory, on your own API keys, AI subscriptions or a local model. | The vendor's own pages disagree | **Through the vendor** | [Vendor says](https://www.byoaik.com/tools/prefy/) |
| [PyGPT](https://pygpt.net/) | Desktop assistant for Windows, macOS and Linux that states plainly it runs on your own API key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/pygpt/) |
| [Screenpipe](https://screenpipe.com/?utm_source=byoaik&utm_medium=directory&utm_campaign=evergreen)<br><sub>own licence, subscription</sub> | Records your screen and audio continuously on your own machine, and can run the AI locally too. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/screenpipe/) |
| [SideNote Pro](https://sidenotepro.com)<br><sub>closed source, one-time price</sub> | Windows AI sidebar for your documents, screenshots and selected text, on your own key or a local model. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/sidenote-pro/) |
| [Witsy](https://github.com/Kochava-Studios/witsy) | BYOK desktop AI assistant and universal MCP client spanning chat, image, video, voice, and search. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/witsy/) |
| [xiaogpt](https://github.com/yihong0618/xiaogpt) | A tool that connects Xiaomi AI speakers to a language model using your own API key or Ollama. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/xiaogpt/) |

<sub>[Back to contents](#contents)</sub>

## Browser extensions

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [ChatGPT Box](https://github.com/ChatGPTBox-dev/chatGPTBox) | Deep AI integration in your browser with sidebar chat, selection tools, and page summarization. | Your browser | Direct | [Read the code](https://www.byoaik.com/tools/chatgpt-box/) |
| [ChatHub](https://github.com/chathub-dev/chathub) | Several chatbots side by side in one extension, usable through your own API keys. | Your browser | Direct | [Read the code](https://www.byoaik.com/tools/chathub/) |
| [ChromeClaw](https://github.com/algopian/chromeclaw) | OpenClaw's agent ideas in a Chrome extension: load it, add your key, start. | Your browser | Direct | [Read the code](https://www.byoaik.com/tools/chromeclaw/) |
| [dassi](https://dassi.ai)<br><sub>closed source, subscription</sub> | Chrome side-panel agent that carries out web tasks in the accounts you are signed into, on your own model key or included credits. | Your browser | Direct | [Vendor says](https://www.byoaik.com/tools/dassi/) |
| [FluentRead](https://read.thinkstu.com/) | A browser extension for bilingual page translation that can use your own AI provider or a local model. | Your browser | Direct | [Read the code](https://www.byoaik.com/tools/fluentread/) |
| [HARPA AI](https://harpa.ai)<br><sub>closed source, paid plans</sub> | Browser automation and chat extension. Prompts on your own key go direct, but the key itself is stored on the vendor's servers. | **With the vendor**, encrypted | Direct | [Vendor says](https://www.byoaik.com/tools/harpa-ai/) |
| [Immersive Translate](https://immersivetranslate.com)<br><sub>closed source, paid plans</sub> | Bilingual web page translation extension that can use your own OpenAI, Gemini, DeepSeek or other key. | Your browser | Direct | [Vendor says](https://www.byoaik.com/tools/immersive-translate/) |
| [Nanobrowser](https://www.nanobrowser.ai/) | Open-source Chrome extension running multi-agent AI web automation with your own LLM keys. | Your browser | Direct | [Read the code](https://www.byoaik.com/tools/nanobrowser/) |
| [OpenBUA](https://openbua.com) | Open-source Chrome agent that fills in forms and works through web pages on your own key. | Your browser | Direct | [Read the code](https://www.byoaik.com/tools/openbua/) |
| [Page Assist](https://docs.pageassist.xyz/) | Open-source browser extension giving a sidebar and web UI for local and cloud AI models via your own keys. | Your browser | Direct | [Ran it](https://www.byoaik.com/tools/page-assist/) |
| [Pie](https://www.pie.chat)<br><sub>closed source, paid plans</sub> | Browser side panel that reads pages, fills in forms and carries out web tasks, on your own API key or a subscription. | Your browser | Direct | [Vendor says](https://www.byoaik.com/tools/pie/) |
| [Read Frog](https://readfrog.app/) | Open-source AI browser extension for immersive bilingual translation and language learning. | Your browser | Direct | [Read the code](https://www.byoaik.com/tools/read-frog/) |
| [Summarize](https://github.com/steipete/summarize) | Point at any URL, YouTube, podcast, PDF, or file and get the gist, via Chrome/Firefox sidebar or CLI using your own model API key. | Your browser | Direct | [Ran it](https://www.byoaik.com/tools/summarize/) |
| [WebBrain](https://github.com/webbrain-one/webbrain) | Chrome and Firefox browsing agent that can point at any OpenAI-compatible server, including yours. | Your browser | Direct | [Read the code](https://www.byoaik.com/tools/webbrain/) |

<sub>[Back to contents](#contents)</sub>

## Writing

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [AFFiNE](https://affine.pro) | Open-source workspace for documents and whiteboards, in the style of Notion and Miro, whose AI can run on your own OpenAI, Anthropic or Gemini key. | Your own setup, encrypted | Direct, if you run it yourself | [Read the code](https://www.byoaik.com/tools/affine/) |
| [AI Novel Generator](https://github.com/YILING0013/AI_NovelGenerator) | A long-form novel writing tool where you add your own model endpoint and API key in settings. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/ai-novel-generator/) |
| [AiNiee](https://github.com/NEKOparapa/AiNiee) | A translation tool for games, novels, documents and subtitles that uses an AI interface you configure. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/ainiee/) |
| [AppFlowy AI](https://appflowy.com/)<br><sub>paid plans</sub> | Open-source Notion alternative with AI on local Ollama models, or on your own key if you host the server. | Your own setup | Direct | [Its docs](https://www.byoaik.com/tools/appflowy-ai/) |
| [Copilot for Obsidian](https://www.obsidiancopilot.com/) | Open-source AI assistant plugin for Obsidian with chat, vault Q&A, and agentic workflows over your notes. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/copilot-for-obsidian/) |
| [Drafts](https://getdrafts.com)<br><sub>closed source, paid plans</sub> | Quick-capture notes app for Apple devices whose AI actions run on your own OpenAI, Anthropic or Google key. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/drafts/) |
| [Elephas](https://elephas.app)<br><sub>closed source, subscription</sub> | Desktop writing and knowledge assistant that can run on your own provider key, kept in the system keychain and sent direct. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/elephas/) |
| [Granth](https://granthwriter.com)<br><sub>closed source, free</sub> | Local-first writing studio for fiction and nonfiction books: plain-Markdown manuscripts with whole-book AI on your own key. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/granth/) |
| [InkOS](https://github.com/Narcooo/inkos) | A fiction writing agent that uses your own API key with OpenAI, Anthropic or compatible endpoints, or LM Studio. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/inkos/) |
| [Kallamo](https://kallamo.com) | Desktop studio for roleplay and long-form writing, on your own keys or a local model. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/kallamo/) |
| [Kerlig](https://www.kerlig.com)<br><sub>closed source, one-time price</sub> | AI writing assistant for macOS that works in any app and runs on your own provider API key. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/kerlig/) |
| [Local GPT (Obsidian)](https://github.com/pfrankov/obsidian-local-gpt) | Obsidian plugin for AI note actions that defaults to local Ollama models, or any cloud key you configure yourself. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/local-gpt-obsidian/) |
| [Novelcrafter](https://www.novelcrafter.com)<br><sub>closed source, subscription</sub> | Web app for planning and writing novels; it has no AI of its own and runs on your own API key. | Your browser | Direct | [Vendor says](https://www.byoaik.com/tools/novelcrafter/) |
| [org-ai](https://github.com/rksm/org-ai) | Emacs org-mode package that calls OpenAI, Claude, Perplexity or a local model using the key you set yourself. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/org-ai/) |
| [SiYuan](https://b3log.org/siyuan/en/) | Privacy-first, self-hosted block-based knowledge base with built-in AI writing and Q&A via your own API key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/siyuan/) |
| [SoloMD](https://solomd.app) | Free Markdown editor for computers and phones, with AI rewriting on your own key or a local model. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/solomd/) |
| [Text Generator](https://text-gen.com/) | Obsidian plugin that generates text in your notes from reusable prompt templates, using your own provider API keys. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/text-generator/) |

<sub>[Back to contents](#contents)</sub>

## Productivity

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [AI Actions for Shortcuts](https://sindresorhus.com/ai-actions)<br><sub>closed source, free</sub> | Bring-your-own-key AI actions for Apple Shortcuts on iOS, macOS, and visionOS. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/ai-actions-for-shortcuts/) |
| [AI YouTube Shorts Generator](https://github.com/Anil-matcha/AI-Youtube-Shorts-Generator) | A command line tool that cuts long videos into vertical shorts using an LLM key you provide. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/ai-youtube-shorts-generator/) |
| [AiAssistWorks](https://www.aiassistworks.com)<br><sub>closed source, paid plans</sub> | Add-on for Google Sheets, Docs and Slides that fills cells and writes text with AI on your own provider key. | In your own Google account, encrypted | Not stated | [Vendor says](https://www.byoaik.com/tools/aiassistworks/) |
| [AutoClip](https://autoclip.tv/) | A video clipping tool that cuts long videos into short clips with your own API key or local Ollama and LM Studio. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/autoclip/) |
| [BallonsTranslator](https://github.com/dmMaze/BallonsTranslator) | A comic and manga translation tool that can use OpenAI-compatible services with your key, or local models. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/ballonstranslator/) |
| [Banana Slides](https://bananaslides.online) | Slide deck generator that creates editable presentations from prompts using your own Gemini or OpenAI-style key. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/banana-slides/) |
| [Baserow](https://baserow.io) | Open-source Airtable alternative whose AI field runs on your own OpenAI, Anthropic, Mistral, OpenRouter or Ollama key. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/baserow/) |
| [bilingual_book_maker](https://github.com/yihong0618/bilingual_book_maker) | CLI that translates EPUB/TXT/SRT/PDF books into bilingual editions using your own LLM key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/bilingual-book-maker/) |
| [BiliNote](https://www.bilinote.app/) | A self-hosted tool that turns videos into notes using an LLM provider you configure with your own key. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/bilinote/) |
| [calibre](https://calibre-ebook.com) | E-book manager whose optional AI features, such as asking questions about a book, run on your own provider key or a local model. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/calibre/) |
| [Chat2DB](https://chat2db.ai)<br><sub>own licence</sub> | Database client and SQL workspace that uses your own AI model to write, explain and tune queries. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/chat2db/) |
| [Easydict](https://github.com/tisfeng/Easydict) | Mac dictionary and translation app that can use OpenAI, Gemini and other services with your own key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/easydict/) |
| [Grist](https://www.getgrist.com) | Self-hosted spreadsheet and database whose formula assistant uses your own OpenAI or OpenRouter key. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/grist/) |
| [Inbox Zero](https://github.com/elie222/inbox-zero) | Open-source AI email assistant that automates triage, replies, and inbox cleanup. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/inbox-zero/) |
| [Karakeep](https://karakeep.app/) | Self-hostable bookmark-everything app with AI tagging and full-text search. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/karakeep/) |
| [KISS Translator](https://github.com/fishjar/kiss-translator) | Minimalist open-source bilingual webpage translation extension with bring-your-own-key AI support. | Your browser | Direct | [Ran it](https://www.byoaik.com/tools/kiss-translator/) |
| [Koharu](https://koharu.rs/) | Rust-built ML manga translator with optional bring-your-own-key hosted LLM backends. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/koharu/) |
| [KrillinAI](https://www.open-creator.ai) | A video translation and creation workspace that uses your own API key or an OpenAI-compatible provider. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/krillinai/) |
| [Laya](https://laya.aay.sh) | Desktop app that gathers notifications from your work tools and drafts the next step, on your own key or a local model. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/laya/) |
| [manga-image-translator](https://github.com/zyddnys/manga-image-translator) | One-click OCR and translation of text baked into manga, comics, and images, with your own LLM/MT provider keys. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/manga-image-translator/) |
| [Meetily](https://meetily.ai/)<br><sub>paid plans</sub> | Privacy-first, self-hosted AI meeting notetaker with local transcription and BYOK summaries. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/meetily/) |
| [MyAiCollab](https://myaicollab.com)<br><sub>closed source, subscription</sub> | Workspace where several AI models draft, critique and merge one answer, on your own API keys. | **With the vendor**, encrypted | **Through the vendor** | [Vendor says](https://www.byoaik.com/tools/myaicollab/) |
| [NameQuick](https://www.namequick.app)<br><sub>closed source, one-time price</sub> | Mac and Windows app that renames files by what is in them, on your own provider key or a local model. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/namequick/) |
| [NarratoAI](https://www.narratoai.cn) | Generates narrated, edited videos from source footage using an OpenAI-compatible model with your own key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/narratoai/) |
| [Next AI Draw.io](https://next-ai-drawio.jiang.jp/) | Draw and edit draw.io diagrams by chatting, with your own key. | Your browser | Direct, if you run it yourself | [Read the code](https://www.byoaik.com/tools/next-ai-draw-io/) |
| [NextAI Translator](https://github.com/nextai-translator/nextai-translator) | Open-source browser-extension and desktop translator (successor to OpenAI Translator) that translates, polishes, and summarizes text using your own provider API keys. | Your browser | Direct | [Read the code](https://www.byoaik.com/tools/nextai-translator/) |
| [PowerToys Advanced Paste](https://learn.microsoft.com/en-us/windows/powertoys/advanced-paste) | Microsoft's free Windows utility transforms clipboard text with AI, on the OpenAI, Azure, Gemini, Mistral or Ollama key you configure. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/powertoys-advanced-paste/) |
| [Presenton](https://presenton.ai) | Open-source AI presentation generator you can self-host, with your own provider key or a local model. | Your device | Direct | [Ran it](https://www.byoaik.com/tools/presenton/) |
| [Raycast](https://www.raycast.com)<br><sub>closed source, subscription</sub> | Launcher for Mac, Windows and iPhone. Its AI features (Raycast AI) can run on your own provider key, on a paid plan. | Your device | Vendor's pages disagree | [Vendor says](https://www.byoaik.com/tools/raycast/) |
| [Readest](https://readest.com/) | Cross-platform open-source EPUB/PDF reader with built-in translation and BYOK AI reading tools. | Your browser | Direct | [Read the code](https://www.byoaik.com/tools/readest/) |
| [Triplo AI](https://triplo.ai)<br><sub>closed source, subscription</sub> | Hotkey AI assistant that works inside any desktop or mobile app, using included models, your own API key, or local models. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/triplo-ai/) |
| [ViMax](https://github.com/HKUDS/ViMax) | A command line agent that turns ideas, scripts or novels into multi-shot videos using model keys you configure. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/vimax/) |
| [Zero (Mail0)](https://0.email) | Open-source AI email client whose writing and triage features run on the OpenRouter key in your own deployment. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/zero-mail0/) |

<sub>[Back to contents](#contents)</sub>

## Voice and transcription

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [Anarlog](https://anarlog.so/) | Open-source, local-first AI meeting notetaker for macOS with bring-your-own-key and local model support. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/anarlog/) |
| [Buzz](https://chidiwilliams.github.io/buzz/) | Cross-platform desktop app to transcribe and translate audio offline with Whisper, or via your own OpenAI-compatible API key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/buzz/) |
| [CapsWriter-Offline](https://github.com/HaujetZhao/CapsWriter-Offline) | Windows voice typing tool with offline recognition and optional LLM roles using your own key or a local model. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/capswriter-offline/) |
| [DictaZero](https://dictazero.mykkai.com/en/) | Dictation for Mac and Windows that types what you say into any app, on your own speech and AI keys or offline. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/dictazero/) |
| [FluidVoice](https://www.fluidvoice.com) | macOS dictation app with on-device speech models and optional cleanup through your own AI provider key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/fluidvoice/) |
| [FunClip](https://huggingface.co/spaces/FunAudioLLM/FunClip) | A video transcription and clipping tool that uses your own LLM key through OpenAI-compatible endpoints. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/funclip/) |
| [Handy](https://handy.computer) | Offline speech-to-text desktop app that types your dictation into any text field, with optional clean-up on your own key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/handy/) |
| [LiveKit Agents](https://docs.livekit.io/agents) | Open-source framework for building real-time voice agents on the model and speech services you pick. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/livekit-agents/) |
| [MacWhisper](https://www.macwhisper.com)<br><sub>closed source, paid plans</sub> | Mac transcription app that runs speech models on your own machine. The Pro licence adds cloud AI on your own keys. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/macwhisper/) |
| [OpenWhispr](https://openwhispr.com/) | Privacy-first voice-to-text dictation with local Whisper/Parakeet and bring-your-own-key cloud AI. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/openwhispr/) |
| [Pipecat](https://pipecat.ai) | Open-source Python framework for building real-time voice agents from the services you choose. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/pipecat/) |
| [pyVideoTrans](https://pyvideotrans.com) | Desktop tool that translates a video into another language with subtitles and dubbing. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/pyvideotrans/) |
| [Scowld](https://www.scowld.xyz)<br><sub>paid plans</sub> | Free voice companion for iPhone and iPad with an animated character, on your own key or a model on the device. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/scowld/) |
| [SmartSub](https://smartsub.linxiaodong.com/) | A subtitle tool that transcribes with local Whisper and translates with your own key or Ollama. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/smartsub/) |
| [Subtitle Edit](https://www.nikse.dk/subtitleedit) | Mature open-source subtitle editor with Whisper transcription and BYOK LLM auto-translation. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/subtitle-edit/) |
| [Superwhisper](https://superwhisper.com)<br><sub>closed source, paid plans</sub> | Dictation app for Mac, Windows and iPhone that can post-process text with your own provider key on its Pro plan. | Not stated | Direct | [Vendor says](https://www.byoaik.com/tools/superwhisper/) |
| [Thunai Edge](https://www.thunai.ai/edge)<br><sub>closed source, paid plans</sub> | Desktop app for contact centres that records calls and screen activity locally, with offline, hybrid or own-key cloud models. | Not stated | Not stated | [Vendor says](https://www.byoaik.com/tools/thunai-edge/) |
| [Tironian Notes](https://tironian.sheremetov.com/?utm_source=byoaik&utm_medium=referral)<br><sub>closed source, free</sub> | Free Mac app that records calls without a bot and transcribes them on your Mac, with summaries on your own key or a local model. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/tironian-notes/) |
| [Verenu](https://verenu.com) | Free dictation app for Windows, Mac and Linux that types what you say, with local models or your own key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/verenu/) |
| [VideoCaptioner](https://www.videocaptioner.cn) | A subtitle tool that transcribes video and uses an OpenAI-compatible LLM you configure to polish and translate captions. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/videocaptioner/) |
| [VideoLingo](https://videolingo.io/) | Cuts, translates, aligns and dubs video subtitles in one automated run, on your own model key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/videolingo/) |
| [VoiceInk](https://tryvoiceink.com/) | Open-source macOS dictation app with local whisper.cpp and bring-your-own-key cloud STT and AI cleanup. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/voiceink/) |
| [VoxtMini](https://actnow.dev/voxtmini) | Free Mac app that types what you say in any app and translates or rewrites text, with local models or your own keys. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/voxtmini/) |
| [Whisper (Obsidian)](https://github.com/nikdanilov/whisper-obsidian-plugin) | Obsidian speech-to-text plugin that transcribes recorded or uploaded audio via any Whisper-compatible API using your own key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/whisper-obsidian/) |
| [Whispering](https://epicenter.so/whispering/) | Open-source, local-first dictation and transcription with your own API keys. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/whispering/) |
| [Whytap](https://whytap.ai) | Free Mac app for dictation, meeting notes and a voice agent, on your own keys or speech models on the Mac. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/whytap/) |

<sub>[Back to contents](#contents)</sub>

## Research

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [AI-Researcher](https://github.com/HKUDS/AI-Researcher) | A research automation agent system configured with your own OpenRouter or provider keys in a .env file. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/ai-researcher/) |
| [Crawl4AI](https://github.com/unclecode/crawl4ai) | Crawler built for feeding LLMs, running locally with no service between you and the web. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/crawl4ai/) |
| [Data Formulator](https://data-formulator.ai/) | Microsoft research tool for exploring and charting data with an AI model you connect. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/data-formulator/) |
| [Deep Research](https://github.com/u14app/deep-research) | Deep research app you run yourself that writes long reports with any LLM. Your key stays in your browser or in your own setup. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/deep-research/) |
| [DeepSearcher](https://zilliztech.github.io/deep-searcher/) | A Python library for deep research over private data that uses an LLM provider you configure. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/deepsearcher/) |
| [GPT Researcher](https://gptr.dev) | Autonomous agent that runs deep multi-source web research and writes cited reports using your own LLM provider. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/gpt-researcher/) |
| [Insitu](https://fengfuwan.com/en/products/insitu/)<br><sub>paid plans</sub> | Desktop reader that sets a Simplified Chinese translation beside each page of an English PDF, on your own key or a local model. | Your device | Direct | [Ran it](https://www.byoaik.com/tools/insitu/) |
| [Local Deep Research](https://github.com/LearningCircuit/local-deep-research) | Local-first agentic deep-research assistant that produces cited reports across web, academic, and private sources. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/local-deep-research/) |
| [Morphic](https://github.com/miurla/morphic) | Open-source AI answer engine with a generative UI, bring your own provider key. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/morphic/) |
| [Open Notebook](https://www.open-notebook.ai/) | Open-source, privacy-first NotebookLM alternative that chats with your sources and generates multi-speaker AI podcasts. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/open-notebook/) |
| [PaperQA2](https://github.com/Future-House/paper-qa) | Citation-backed question answering over your own library of scientific PDFs, on whichever provider key you export. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/paperqa2/) |
| [Scira](https://github.com/zaidmukaddam/scira) | Open-source agentic AI search engine that plans, retrieves, and cites sources inline. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/scira/) |
| [SurfSense](https://www.surfsense.com) | Open-source desktop app that researches and edits your own documents, on a local model or your own provider key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/surfsense/) |
| [The AI Scientist](https://github.com/SakanaAI/AI-Scientist)<br><sub>own licence</sub> | A research automation system that runs LLMs through API keys you set as environment variables. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/the-ai-scientist/) |
| [Translate for Zotero](https://github.com/windingwind/zotero-pdf-translate) | A Zotero plugin that translates papers and notes with services such as OpenAI and Claude using your own key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/translate-for-zotero/) |
| [TrendRadar](https://sansan0.github.io/TrendRadar/) | Self-hosted trend and news monitor that filters and summarises with the AI key you provide. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/trendradar/) |
| [Vane](https://github.com/ItzCrazyKns/Vane) | Open-source, self-hostable AI search engine (formerly Perplexica) that answers with citations using SearXNG plus your own LLM provider. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/perplexica/) |
| [Zotero GPT](https://github.com/MuiseDestiny/zotero-gpt) | Zotero plugin that answers questions about papers and notes using the API key and endpoint you set. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/zotero-gpt/) |

<sub>[Back to contents](#contents)</sub>

## Documents and PDFs

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [Auto-Analyst](https://github.com/FireBird-Technologies/Auto-Analyst) | Self-hosted data science agent that cleans, analyses and plots on your own provider key. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/auto-analyst/) |
| [BabelDOC](https://funstory-ai.github.io/BabelDOC/) | PDF document translator that calls any OpenAI-compatible model with your own key and base URL. | Your device | Direct | [Ran it](https://www.byoaik.com/tools/babeldoc/) |
| [DocsGPT](https://www.docsgpt.cloud) | Self-hosted document search, chat and agents over your own files: bring your own OpenAI, Anthropic, Gemini or local key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/docsgpt/) |
| [Kotaemon](https://cinnamon.github.io/kotaemon/) | Self-hosted chat-with-your-documents RAG interface with citation highlighting, running on your own API key or a local model. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/kotaemon/) |
| [Marker](https://github.com/datalab-to/marker) | PDF to markdown that runs its own vision models locally, with LLM boosting on your key. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/marker/) |
| [MarkItDown](https://github.com/microsoft/markitdown) | Microsoft's file-to-markdown converter, with image description and OCR on a client you provide. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/markitdown/) |
| [Paperless-AI](https://clusterzx.github.io/paperless-ai/) | Document archive companion that tags and titles documents with your own provider key or local Ollama. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/paperless-ai/) |
| [PDFMathTranslate](https://pdf2zh.com) | Translates scientific PDFs while keeping formulas and layout, using a translation service or model you pick. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/pdfmathtranslate/) |
| [PrivateGPT](https://github.com/zylon-ai/private-gpt) | Self-hosted API and workbench UI for document Q&A and agents, running on any OpenAI-compatible model server you point it at, local or remote. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/privategpt/) |
| [QAnything](https://qanything.ai) | A self-deployed question answering system over your documents that connects to OpenAI-compatible model endpoints. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/qanything/) |
| [RAGFlow](https://ragflow.io) | Open-source RAG engine with deep document understanding for grounded, cited document Q&A. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/ragflow/) |

<sub>[Back to contents](#contents)</sub>

## Knowledge and memory

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [AnythingLLM](https://anythingllm.com/)<br><sub>paid plans</sub> | All-in-one local-first AI app for document chat (RAG) and agents, with bring-your-own-key support for nearly every LLM provider. | Your device | Direct | [Ran it](https://www.byoaik.com/tools/anythingllm/) |
| [cognee](https://www.cognee.ai/) | Memory for agents built as an ECL pipeline, with an Ollama path that needs no cloud key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/cognee/) |
| [FastGPT](https://fastgpt.cn)<br><sub>own licence</sub> | Self-hosted platform for building question-answering apps with retrieval and visual workflows. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/fastgpt/) |
| [Graphiti](https://help.getzep.com/graphiti) | Temporal knowledge graph for agent memory, where facts carry the time they were true. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/graphiti/) |
| [GraphRAG](https://microsoft.github.io/graphrag/) | Microsoft's graph RAG pipeline, driven by a key you place in its own config. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/graphrag/) |
| [Khoj](https://khoj.dev/) | Open-source, self-hostable AI second brain that chats with your documents and the web. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/khoj/) |
| [LightRAG](https://github.com/HKUDS/LightRAG) | Graph-based RAG that will run end to end against a local Ollama, with no cloud key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/lightrag/) |
| [MaxKB](https://maxkb.cn) | Self-hosted platform for building knowledge-base agents for a company, on models you connect. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/maxkb/) |
| [mem0](https://mem0.ai/) | Memory layer for agents that you can run as a library or self-host, on your own model key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/mem0/) |
| [Onyx](https://onyx.app)<br><sub>paid plans</sub> | Open-source enterprise search and AI assistant that works with every LLM and connects to your knowledge sources. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/onyx/) |
| [OpenAgent](https://github.com/the-open-agent/openagent) | Self-hostable personal assistant pairing your own RAG knowledge base with thirty-plus model providers. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/openagent/) |
| [PandaWiki](https://pandawiki.docs.baizhi.cloud/) | Self-hosted knowledge base builder with AI writing, Q&A and search through a model you configure. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/pandawiki/) |
| [Supermemory](https://supermemory.ai/) | Memory API you can self-host, taking your own provider key rather than issuing one. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/supermemory/) |
| [Trilium Notes](https://triliumnotes.org) | A hierarchical note-taking app with an optional AI assistant that uses a provider you choose, or a local model. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/trilium-notes/) |
| [WeKnora](https://weknora.weixin.qq.com) | Self-hosted knowledge platform from Tencent that turns documents into searchable answers and agents. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/weknora/) |

<sub>[Back to contents](#contents)</sub>

## Images and video

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [ComfyUI-Copilot](https://github.com/ATH-MaaS/ComfyUI-Copilot) | ComfyUI assistant node that helps you debug and change workflows with your own API key, base URL or a local LM Studio model. | Your browser | **Through the vendor** | [Read the code](https://www.byoaik.com/tools/comfyui-copilot/) |
| [Huobao Drama](https://github.com/chatfire-AI/huobao-drama)<br><sub>own licence</sub> | Short drama video generator where text, image and video model keys are set in its own settings page. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/huobao-drama/) |
| [InvokeAI](https://invoke.ai/) | Open-source Stable Diffusion creative studio with BYOK cloud image models. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/invokeai/) |
| [Logo Creator](https://www.logo-creator.io/)<br><sub>own licence</sub> | A logo generator that you run yourself with your own Together AI key. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/logo-creator/) |
| [Open Generative AI](https://github.com/Anil-matcha/Open-Generative-AI) | Self-hosted image and video studio where the key sits in your browser and local models need no key at all. | Your browser | Direct, if you run it yourself | [Ran it](https://www.byoaik.com/tools/open-generative-ai/) |
| [OpenMontage](https://www.openmontage.video/) | Open-source video production system that your coding agent drives, using the media service keys you add. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/openmontage/) |
| [Pixelle-Video](https://github.com/ATH-MaaS/Pixelle-Video) | Turns a topic into a finished short video, with the LLM and media models set to your own API keys or Ollama. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/pixelle-video/) |

<sub>[Back to contents](#contents)</sub>

## Learning

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [Adun](https://adun.dev)<br><sub>closed source, subscription</sub> | AI tutor on the web and desktop that plans lessons around your goal, on your own Anthropic key or a local model. | **With the vendor**, encrypted | **Through the vendor** | [Vendor says](https://www.byoaik.com/tools/adun/) |
| [Anki AI Utils](https://github.com/thiswillbeyourgithub/AnkiAIUtils) | Improves the Anki flashcards you keep failing with AI explanations, mnemonics and images, on your own key. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/anki-ai-utils/) |
| [ChatTutor](https://github.com/HugeCatLab/ChatTutor) | Self-hosted visual AI tutor with a whiteboard and mind maps, running on your own OpenAI, Anthropic or DeepSeek key. | Your browser | Direct | [Read the code](https://www.byoaik.com/tools/chattutor/) |
| [DeepTutor](https://deeptutor.info) | Self-hosted personal tutoring agent over your own documents. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/deeptutor/) |
| [Jupyter AI](https://jupyter-ai.readthedocs.io/) | Generative AI inside JupyterLab, the notebook most teaching and research actually happens in. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/jupyter-ai/) |
| [LearnHouse](https://learnhouse.app/) | Self-hosted learning platform with AI woven through courses, assignments and auto-grading. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/learnhouse/) |
| [Open TutorAI](https://github.com/Open-TutorAi/open-tutor-ai-CE) | Self-hosted tutoring platform that connects to Ollama or any OpenAI-compatible endpoint you point it at. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/open-tutorai/) |
| [OpenMAIC](https://github.com/THU-MAIC/OpenMAIC) | Multi-agent AI classroom from Tsinghua that turns a topic into a course, on providers you configure. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/openmaic/) |
| [OpenTutor](https://github.com/zijinz456/OpenTutor) | Block-based adaptive learning workspace that turns your own course material into notes, quizzes and flashcards on your own key. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/opentutor/) |

<sub>[Back to contents](#contents)</sub>

## Marketing

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [AI Engine (WordPress)](https://wordpress.org/plugins/ai-engine/) | WordPress's most-installed AI plugin: every chatbot and content feature runs on the key you paste in. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/ai-engine-wordpress/) |
| [BlogPilot](https://github.com/IamRamgarhia/BlogPilot-Open-Source-AI-SEO-Content-Studio) | Self-hostable SEO content studio covering keyword research, audits and topic authority on one AI key you supply. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/blogpilot/) |
| [LeanScout](https://leanscout.vercel.app)<br><sub>closed source, paid plans</sub> | Browser tool for sales prospecting that reads company homepages and drafts outreach using your own Gemini key. | Your browser | Direct | [Vendor says](https://www.byoaik.com/tools/leanscout/) |
| [OpenShorts](https://www.openshorts.app/) | A self-hosted clip generator that turns long videos into vertical shorts using your own Gemini key or a local LLM. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/openshorts/) |
| [Postiz](https://postiz.com) | Self-hosted social scheduler whose AI copilot and image generation run on the OpenAI key in your own deployment. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/postiz/) |
| [Shotluma](https://shotluma.com) | Free App Store screenshot editor in the browser, with AI design on your own provider key. | Your browser | Direct, if you run it yourself | [Read the code](https://www.byoaik.com/tools/shotluma/) |
| [TryPost](https://trypost.it/) | Self-hosted social scheduling with an AI copilot running on keys you put in your own .env. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/trypost/) |
| [Vacarme](https://vacarme.ai)<br><sub>closed source, paid plans</sub> | Windows app whose AI agent writes, researches and posts on your social accounts, on your own provider key. | Your device | Vendor's pages disagree | [Vendor says](https://www.byoaik.com/tools/vacarme/) |

<sub>[Back to contents](#contents)</sub>

## App builders

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [Agentful](https://www.agentful.dev)<br><sub>closed source, paid plans</sub> | Builds web apps from a brief. In the browser your provider key is stored with the vendor; the command-line tool can keep it in a local file. | **With the vendor**, encrypted | **Through the vendor** | [Vendor says](https://www.byoaik.com/tools/agentful/) |
| [Budibase](https://budibase.com) | Self-hosted low-code platform for internal tools and AI agents, connected to your own provider key. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/budibase/) |
| [Dyad](https://dyad.sh)<br><sub>own licence</sub> | Local open-source AI app builder: an alternative to hosted builders that runs on your machine and your own keys. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/dyad/) |
| [Fragments by E2B](https://fragments.e2b.dev) | A Next.js template for AI-generated apps that runs on LLM provider keys you set in a .env file. | Your browser | Direct | [Read the code](https://www.byoaik.com/tools/fragments-by-e2b/) |
| [LlamaCoder](https://llamacoder.together.ai/) | Open v0 alternative that builds a React app from a prompt, on a key you provide. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/llamacoder/) |
| [Loupe](https://tryloupe.app) | Windows app that designs and builds websites with AI, on your own keys or the AI plans you already have. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/loupe/) |
| [Napkins](https://www.napkins.dev/) | Turns a wireframe or screenshot into a working app, running on your own key. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/napkins/) |
| [Open Design](https://open-design.ai) | Local-first design workspace where AI agents build prototypes, sites, slides and media on your own model key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/open-design/) |
| [Open Lovable](https://github.com/firecrawl/open-lovable) | Recreates a website as a React app from its URL, using your own model and scraping keys. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/open-lovable/) |
| [OpenUI](https://github.com/wandb/openui) | Describe a user interface in words and see it rendered live, on your own model key. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/openui/) |
| [Refly](https://refly.ai)<br><sub>own licence</sub> | A self-deployed workflow and skill builder where you add your own model provider in settings. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/refly/) |
| [Replit](https://replit.com)<br><sub>closed source, paid plans</sub> | Browser-based app builder where the apps you build can call AI providers on your own key. Replit's own Agent cannot. | **With the vendor**, encrypted | Not stated | [Vendor says](https://www.byoaik.com/tools/replit/) |
| [screenshot-to-code](https://screenshottocode.com) | Turns screenshots and mockups into working front-end code using the OpenAI, Anthropic or Gemini key you supply. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/screenshot-to-code/) |
| [Taskade](https://www.taskade.com)<br><sub>closed source, subscription</sub> | Workspace for building AI agents, automations and small apps, with your own provider key on paid plans. | **With the vendor**, encrypted | **Through the vendor** | [Vendor says](https://www.byoaik.com/tools/taskade/) |

<sub>[Back to contents](#contents)</sub>

## Automation

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [Activepieces](https://www.activepieces.com/) | Open-source, self-hostable Zapier alternative with native AI steps and an MCP-based agent toolkit. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/activepieces/) |
| [Agent Browser](https://github.com/vercel-labs/agent-browser) | Vercel Labs' Rust CLI giving an agent direct browser control from the terminal. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/agent-browser/) |
| [AstrBot](https://astrbot.app) | Self-hosted chatbot and agent framework that connects many messaging platforms to the model you choose. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/astrbot/) |
| [Automatisch](https://automatisch.io) | Self-hosted Zapier alternative whose AI steps run on the key you paste in, not a shared one. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/automatisch/) |
| [Botpress](https://botpress.com)<br><sub>paid plans</sub> | Agent and chatbot builder that runs on Botpress Cloud. Your own model works only on its Enterprise plan. | **With the vendor**, encrypted | **Through the vendor** | [Read the code](https://www.byoaik.com/tools/botpress/) |
| [Browser Use](https://browser-use.com/) | Point any model at a real browser and let it click, on a key and an endpoint you choose. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/browser-use/) |
| [Browser Use Web UI](https://browser-use.com) | Local web interface for running a browser-controlling AI agent on your own model key. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/browser-use-web-ui/) |
| [ChatBotKit](https://chatbotkit.com)<br><sub>closed source, subscription</sub> | Hosted platform for AI agents on your website and in chat apps that can run on your own provider key. | **With the vendor** | **Through the vendor** | [Vendor says](https://www.byoaik.com/tools/chatbotkit/) |
| [CowAgent](https://cowagent.ai) | Self-hosted personal AI assistant that plans tasks, runs tools and answers across several chat channels. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/cowagent/) |
| [LangBot](https://space.langbot.app/cloud) | Self-hosted platform for running AI agents inside Discord, Slack, Telegram, WeChat and other chat apps. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/langbot/) |
| [Midscene.js](https://midscenejs.com) | Automates web and mobile interfaces from plain-language instructions, on a vision model you choose. | Your browser | Direct | [Read the code](https://www.byoaik.com/tools/midscene-js/) |
| [MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | Generate short videos from a topic with your own model and media keys. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/moneyprinterturbo/) |
| [n8n](https://n8n.io/)<br><sub>own licence, paid plans</sub> | Fair-code workflow automation with native AI Agent and LangChain nodes. | Your own setup, encrypted | Direct | [Read the code](https://www.byoaik.com/tools/n8n/) |
| [Page Agent](https://alibaba.github.io/page-agent/) | In-page JavaScript agent that controls a web interface from natural-language instructions. | Your browser | Direct | [Read the code](https://www.byoaik.com/tools/page-agent/) |
| [Pakt](https://usepakt.ai)<br><sub>closed source</sub> | Browser agent that checks its trades and payments against your limits; its chat can run on your own key. | Your browser | Direct | [Vendor says](https://www.byoaik.com/tools/pakt/) |
| [PockoBots](https://www.pockobots.com) | Android app whose AI bots code, browse and run tasks on the phone itself, on your own key or a plan you have. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/pockobots/) |
| [Stagehand](https://www.stagehand.dev/) | Browser automation that mixes code and natural language, on an API key you pass in. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/stagehand/) |
| [wechat-bot](https://github.com/wangrongding/wechat-bot) | Chat bot for WeChat, Telegram, WhatsApp and Lark that replies using your own model key or Ollama. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/wechat-bot/) |
| [Zapier](https://zapier.com)<br><sub>closed source, paid plans</sub> | Automation platform whose AI steps can run on your own provider account. Zapier still charges tasks for each step. | **With the vendor**, encrypted | **Through the vendor** | [Vendor says](https://www.byoaik.com/tools/zapier/) |

<sub>[Back to contents](#contents)</sub>

## Agent frameworks

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [Agent Zero](https://agent-zero.ai) | Self-hosted, Docker-sandboxed autonomous agent framework that writes and runs its own code using your provider keys. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/agent-zero/) |
| [AgenticSeek](http://agenticseek.tech) | Autonomous agent that browses, codes and plans, built to run fully on local models. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/agenticseek/) |
| [Agentivity](https://www.agentivity.io/)<br><sub>own licence, paid plans</sub> | No-code builder for AI agents, teams of agents and workflows, free on your own server or hosted, with your own AI key. | Your own setup | Direct, if you run it yourself | [Read the code](https://www.byoaik.com/tools/agentivity/) |
| [Agno](https://agno.com/) | High-performance agent framework, with a telemetry default it documents and one env var to disable. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/agno/) |
| [AI Town](https://convex.dev/ai-town) | A starter kit for a virtual town of AI characters that runs on Ollama or a cloud LLM key you provide. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/ai-town/) |
| [assistant-ui](https://www.assistant-ui.com) | TypeScript/React component library for building production AI chat UIs wired to your own provider keys and backend. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/assistant-ui/) |
| [AutoGPT](https://agpt.co/)<br><sub>own licence</sub> | Open-source autonomous AI agent platform with a low-code visual builder you can self-host with your own keys. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/autogpt/) |
| [BeeAI Framework](https://framework.beeai.dev) | Open-source framework for building production-ready multi-agent systems in Python and TypeScript with a unified, bring-your-own-key LLM backend. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/beeai-framework/) |
| [BrowserOS](https://www.browseros.com/) | Open-source agentic browser that runs AI agents to automate web tasks with your own API keys. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/browseros/) |
| [ChatDev](https://github.com/OpenBMB/ChatDev) | Multi-agent framework in which role-playing agents collaborate to build software from a prompt. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/chatdev/) |
| [Coze Studio](https://github.com/coze-dev/coze-studio) | Self-hosted visual platform for building, debugging and deploying AI agents. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/coze-studio/) |
| [CrewAI](https://www.crewai.com/) | Open-source Python framework for orchestrating collaborative, role-playing autonomous AI agents. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/crewai/) |
| [DB-GPT](http://docs.dbgpt.cn) | Open-source framework for building data agents and chat-with-your-database apps. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/db-gpt/) |
| [DeerFlow](https://github.com/bytedance/deer-flow) | ByteDance's open-source super-agent harness for deep research, coding, and content, with bring-your-own-key LLMs. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/deerflow/) |
| [Dify](https://dify.ai/)<br><sub>own licence, paid plans</sub> | Open-source platform for building agentic AI workflows and RAG apps with your own model keys. | Your own setup, encrypted | Direct | [Ran it](https://www.byoaik.com/tools/dify/) |
| [elizaOS](https://elizaresearch.ai/) | Open-source framework for building and running autonomous agents with plugins and memory. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/elizaos/) |
| [Fay](https://github.com/xszyou/Fay) | A digital human agent framework that connects to OpenAI-compatible or local language models you choose. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/fay/) |
| [Flowly](https://useflowlyapp.com) | Personal AI agent for the terminal and your chat apps that runs on your own computer, with your own keys. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/flowly/) |
| [Goose](https://block.github.io/goose/) | Block's open-source, extensible AI agent for the CLI and desktop that installs, runs, edits, and tests code with any LLM you bring. | Your device | Direct | [Ran it](https://www.byoaik.com/tools/goose/) |
| [Haystack](https://haystack.deepset.ai/) | Open-source Python framework for building production RAG pipelines and agent workflows with any LLM provider. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/haystack/) |
| [Hermes Agent](https://hermes-agent.nousresearch.com/) | Terminal agent from Nous Research that runs on any provider, or seven different backends. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/hermes-agent/) |
| [LangChain](https://www.langchain.com) | The most widely used open-source LLM app and agent framework; every chat model integration takes your own API key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/langchain/) |
| [Langflow](https://www.langflow.org/) | Open-source visual builder for AI agents and RAG workflows on a node canvas. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/langflow/) |
| [LangGraph](https://langchain-ai.github.io/langgraph/) | Graph-based agent runtime for durable, stateful workflows on providers you configure. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/langgraph/) |
| [LlamaIndex](https://www.llamaindex.ai) | Leading open-source data and agent framework for building research agents; you supply every provider's API key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/llamaindex/) |
| [Mastra](https://mastra.ai/) | Open-source TypeScript framework for building AI agents and graph-based workflows. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/mastra/) |
| [MetaGPT](https://github.com/FoundationAgents/MetaGPT) | Open-source multi-agent software company that turns a one-line requirement into code, using your own LLM key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/metagpt/) |
| [nanobot](https://nanobot.wiki) | Lightweight open-source personal agent you run yourself. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/nanobot/) |
| [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/) | OpenAI's own agent framework, which also drives any OpenAI-compatible endpoint you point it at. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/openai-agents-sdk/) |
| [OpenManus](https://openmanus.github.io/) | Open-source general-purpose agent that plans and carries out tasks with tools, on your own model key. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/openmanus/) |
| [OpenProgram](https://openprogram.io/) | Open-source agent framework with web, terminal and desktop interfaces that runs on your own provider keys. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/openprogram/) |
| [OWL (CAMEL-AI)](https://github.com/camel-ai/owl) | Open-source multi-agent framework for real-world task automation, built on CAMEL-AI. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/owl-camel-ai/) |
| [PraisonAI](https://praison.ai) | A Python agent framework that works with your own provider keys or local models through Ollama. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/praisonai/) |
| [PydanticAI](https://ai.pydantic.dev/) | Type-checked agent framework where the model is a string you swap, not a dependency you inherit. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/pydanticai/) |
| [Self-Operating Computer](https://github.com/OthersideAI/self-operating-computer) | Framework where a multimodal model operates your computer, using your own API key or a local LLaVA model. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/self-operating-computer/) |
| [Sim](https://www.sim.ai/)<br><sub>paid plans</sub> | Open-source visual builder for AI agent workflows with full bring-your-own-key support. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/sim/) |
| [Skyvern](https://github.com/Skyvern-AI/skyvern) | Automate browser-based workflows with LLMs and computer vision instead of brittle selectors. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/skyvern/) |
| [smolagents](https://huggingface.co/docs/smolagents) | Hugging Face's deliberately small agent library, model-agnostic and local-friendly. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/smolagents/) |
| [Talon](https://talon-agent.github.io/) | Self-hosted runtime for one persistent AI agent that follows you across Telegram, Discord, Teams, terminal and desktop. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/talon/) |
| [TEN Framework](https://agent.theten.ai/)<br><sub>own licence</sub> | Framework for building real-time voice AI agents with LLM, speech and TTS keys supplied by you. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/ten-framework/) |
| [TradingAgents](https://tauric.ai) | Multi-agent financial research framework that runs on your own model key. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/tradingagents/) |
| [VoltAgent](https://voltagent.dev) | A TypeScript framework for building agents that call OpenAI, Anthropic, Google or other providers you configure. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/voltagent/) |
| [Windmill](https://www.windmill.dev) | Open-source developer platform that turns scripts into workflows, APIs, and UIs, with bring-your-own-key AI codegen. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/windmill/) |

<sub>[Back to contents](#contents)</sub>

## Prompts and evaluation

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [16x Prompt](https://prompt.16x.engineer)<br><sub>closed source, one-time price</sub> | Desktop app that builds coding prompts from your own files and sends them to a model on your own key. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/16x-prompt/) |
| [Braintrust](https://www.braintrust.dev)<br><sub>closed source, paid plans</sub> | Evaluation and observability platform for AI apps. Your provider keys are stored with the vendor and used through its gateway. | **With the vendor**, encrypted | **Through the vendor** | [Vendor says](https://www.byoaik.com/tools/braintrust/) |
| [ChainForge](https://chainforge.ai) | Visual prompt-engineering environment for comparing prompts across models, with keys you enter or load locally. | Your device | Direct, if you run it yourself | [Read the code](https://www.byoaik.com/tools/chainforge/) |
| [DeepEval](https://github.com/confident-ai/deepeval) | Pytest-style evaluation for LLM apps, with judge models running on your own key or locally. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/deepeval/) |
| [DSPy](https://dspy.ai) | Stanford framework for programming prompts rather than hand-tuning them, against any model on your own key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/dspy/) |
| [Guidance](https://github.com/guidance-ai/guidance) | Constrained prompt-programming library for steering model output structure, authenticated with your own key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/guidance/) |
| [Microsoft Prompt Flow](https://microsoft.github.io/promptflow/) | Microsoft's toolkit for building and testing prompts with your own provider key. Microsoft will retire it on 20 April 2027. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/microsoft-prompt-flow/) |
| [Opik](https://www.comet.com/site/products/opik/) | Self-hostable tracing and evaluation for LLM apps, so the traces stay with you. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/opik/) |
| [promptfoo](https://www.promptfoo.dev) | CLI and library for testing, comparing and red-teaming prompts across providers on your own keys. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/promptfoo/) |
| [PromptLayer](https://www.promptlayer.com)<br><sub>closed source, paid plans</sub> | Prompt management and evaluation platform. Dashboard runs use a key stored with the vendor; SDK runs keep it on your machine. | **With the vendor**, encrypted | **Through the vendor** | [Vendor says](https://www.byoaik.com/tools/promptlayer/) |
| [prompttools](https://github.com/hegelai/prompttools) | Python library for experimenting with and unit-testing prompts, executed locally on your own keys. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/prompttools/) |
| [Ragas](https://docs.ragas.io) | Python toolkit for evaluating language-model apps, scored with the model key you provide. | Your device | Direct | [Ran it](https://www.byoaik.com/tools/ragas/) |

<sub>[Back to contents](#contents)</sub>

## Developer tools and gateways

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [A.I.G (AI-Infra-Guard)](https://tencent.github.io/AI-Infra-Guard/) | AI security scanning platform that evaluates models and agents using an API key and endpoint you provide. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/a-i-g-ai-infra-guard/) |
| [Agentic Ledger](https://agentic-ledger.dev) | Local-first flight recorder for AI agents: every call, tool use, and dollar captured by a transparent proxy on your own key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/agentic-ledger/) |
| [aichat](https://github.com/sigoden/aichat) | All-in-one LLM CLI with Shell Assistant, Chat-REPL, RAG, and agents across 20+ providers using your own keys. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/aichat/) |
| [Arize Phoenix](https://phoenix.arize.com/)<br><sub>own licence, free</sub> | Self-hosted LLM tracing and evaluation, under a source-available licence rather than an open one. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/arize-phoenix/) |
| [AxonHub](https://axonhub.reveric.app) | A self-hosted AI gateway that routes OpenAI, Anthropic and Gemini style calls using your own keys. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/axonhub/) |
| [BYOKit](https://staff-000.github.io/byokit/) | JavaScript and Python library for picking a model and calling the provider directly with a key you pass in. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/byokit/) |
| [CC Switch](https://ccswitch.io) | Desktop app that switches the provider and key used by Claude Code, Codex, OpenCode and similar coding agents. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/cc-switch/) |
| [Claude Code GitHub Action](https://github.com/anthropics/claude-code-action) | A GitHub Action that runs Claude Code on pull requests and issues with your own Anthropic key or cloud account. | In your GitHub repository's secrets | Direct | [Read the code](https://www.byoaik.com/tools/claude-code-github-action/) |
| [Claude Code Router](https://ccrdesk.top/) | Local router that sends requests from Claude Code and other agents to the provider and model you choose. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/claude-code-router/) |
| [Cloudflare AI Gateway](https://developers.cloudflare.com/ai-gateway/)<br><sub>closed source, paid plans</sub> | Hosted gateway in front of model providers. You can store your provider keys with Cloudflare or send them on each request. | **With the vendor** | **Through the vendor** | [Vendor says](https://www.byoaik.com/tools/cloudflare-ai-gateway/) |
| [Coze Loop](https://github.com/coze-dev/coze-loop) | A self-hosted platform for developing, evaluating and monitoring AI agents with model keys you configure. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/coze-loop/) |
| [DBeaver](https://dbeaver.io) | A database client with an AI assistant that connects to OpenAI or any OpenAI-style endpoint you configure. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/dbeaver/) |
| [DeepAudit](https://github.com/lintsinghua/DeepAudit) | A code security auditing tool that runs on the providers you configure, including OpenAI-style relays and local Ollama. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/deepaudit/) |
| [Fabric](https://github.com/danielmiessler/fabric) | Open-source CLI framework for augmenting humans with AI via reusable, crowdsourced prompt "patterns.". | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/fabric/) |
| [Forge](https://forgecode.dev) | Open-source terminal AI pair programmer with BYOK access to 300+ models. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/forge/) |
| [garak](https://garak.ai/) | An LLM vulnerability scanner that probes models through your own API key or local runtimes. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/garak/) |
| [Giskard](https://docs.giskard.ai) | A Python library for testing LLM agents, with judges that run on a provider key you set. | Your device | Direct | [Ran it](https://www.byoaik.com/tools/giskard/) |
| [GPT-Load](https://gpt-load.com) | A self-hosted gateway that pools your own provider API keys behind one endpoint. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/gpt-load/) |
| [gptme](https://gptme.org) | Open-source terminal AI agent that writes code, runs shell/Python, and browses the web with your own provider keys. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/gptme/) |
| [Headroom](https://headroomlabs-ai.github.io/headroom/) | Local proxy that compresses context before it reaches the model, holding your key on your own machine. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/headroom/) |
| [Helicone](https://www.helicone.ai/) | Self-hostable observability proxy for LLM calls, which means it sees the prompts it logs. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/helicone/) |
| [Higress](https://higress.ai) | An AI gateway you deploy yourself that forwards requests to model providers using tokens you configure. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/higress/) |
| [K8sGPT](http://k8sgpt.ai) | A Kubernetes diagnostic CLI that explains problems with your own provider key or local models. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/k8sgpt/) |
| [Kiln](https://kiln.app)<br><sub>own licence</sub> | A desktop workbench for evals, RAG, fine-tuning and agents that uses your own provider keys or Ollama. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/kiln/) |
| [Kodus](https://kodus.io)<br><sub>paid plans</sub> | Open source AI code review for pull requests, self-hosted or cloud, that runs on your own LLM provider API key. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/kodus/) |
| [Kong AI Gateway](https://konghq.com/install/) | An API gateway whose AI features route requests to LLM providers you configure with your own credentials. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/kong-ai-gateway/) |
| [kubectl-ai](https://github.com/gke-labs/kubectl-ai) | Kubernetes command line assistant that uses your own model provider key or a local model. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/kubectl-ai/) |
| [Langfuse](https://langfuse.com) | Self-hosted LLM engineering platform: prompt management, playground and evals all run against a key you bring. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/langfuse/) |
| [LLM](https://llm.datasette.io/) | CLI tool and Python library for accessing many LLMs with your own API keys. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/llm/) |
| [marimo](https://marimo.io/) | Reactive Python notebook stored as plain files, with AI assistance on a key you configure. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/marimo/) |
| [MergeJudge](https://mergejudge.si) | Pull request reviewer you run as a GitHub Action or from the command line, on your own key or with rules alone. | In your GitHub repository's secrets | Direct, if you run it yourself | [Read the code](https://www.byoaik.com/tools/mergejudge/) |
| [MLflow](https://mlflow.org) | An open source platform for tracing and evaluating LLM apps, with a gateway that uses your own provider credentials. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/mlflow/) |
| [OpenCommit](https://github.com/di-sukharev/opencommit) | A CLI that writes git commit messages with your own API key for OpenAI, Claude and others, or local Ollama. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/opencommit/) |
| [Outlet](https://useoutlet.dev/) | SDK that lets an app use a customer's own AI account, either with a pasted key or a capped, revocable key from a hosted vault. | **With the vendor**, encrypted | Direct | [Read the code](https://www.byoaik.com/tools/outlet/) |
| [OxideTerm](https://oxideterm.app) | Free SSH client and terminal with an optional AI assistant that runs on your own key or a local model. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/oxideterm/) |
| [PentAGI](https://pentagi.com) | Self-hosted autonomous penetration testing system on your own provider keys. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/pentagi/) |
| [PentestGPT](https://github.com/GreyDGL/PentestGPT) | Penetration testing agent that guides and automates a test using the model key you supply. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/pentestgpt/) |
| [Pi](https://github.com/earendil-works/pi) | Minimal open-source AI agent toolkit and coding-agent CLI with a unified multi-provider LLM API, BYOK. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/pi/) |
| [Plano](https://planoai.dev) | A proxy and data plane for agentic apps that routes to LLM providers using keys you put in its config. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/plano/) |
| [Portkey AI Gateway](https://portkey.ai/docs/product/ai-gateway) | Open-source gateway that routes one API to many model providers, with retries, fallbacks and guardrails. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/portkey-ai-gateway/) |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/) | Open-source terminal coding agent (Gemini-CLI fork) that runs on your own API key for any OpenAI/Anthropic/Gemini-compatible endpoint. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/qwen-code/) |
| [Robin Review](https://www.robinreview.dev) | GitHub Action that reviews your pull requests with the AI model you choose, on your own key. | In your GitHub repository's secrets | Direct | [Read the code](https://www.byoaik.com/tools/robin-review/) |
| [Shannon](https://keygraph.io/) | AI penetration tester that reads your source code and runs real exploits against your own web app. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/shannon/) |
| [ShellGPT (sgpt)](https://github.com/TheR1D/shell_gpt) | Natural-language CLI that turns prompts into shell commands, code, and answers via your own LLM key. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/shellgpt-sgpt/) |
| [SQL Chat](https://github.com/sqlchat/sqlchat) | A chat-based SQL client you run yourself with your own OpenAI key or a compatible endpoint such as Ollama. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/sql-chat/) |
| [Strix](https://strix.ai) | Open-source AI penetration testing agents that run on your own LLM key. | On your own machine, in an environment variable | Direct | [Read the code](https://www.byoaik.com/tools/strix/) |
| [txtai](https://neuml.github.io/txtai/) | Embeddings database that runs models locally by default, with cloud providers optional. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/txtai/) |
| [Vercel AI Gateway](https://vercel.com/ai-gateway)<br><sub>closed source, paid plans</sub> | Hosted model gateway that accepts your own provider keys, but only with purchased credits, and falls back to Vercel's keys by default. | **With the vendor** | **Through the vendor** | [Vendor says](https://www.byoaik.com/tools/vercel-ai-gateway/) |
| [Warp](https://www.warp.dev/)<br><sub>paid plans</sub> | Agentic terminal / development environment with an AI agent built into the shell, supporting your own provider API keys. | Your device | **Through the vendor** | [Read the code](https://www.byoaik.com/tools/warp/) |
| [Wave Terminal](https://www.waveterm.dev) | Open-source terminal with built-in AI chat that can use your own provider key or a local model. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/wave-terminal/) |
| [WhoDB](https://whodb.com) | A database explorer with optional chat that uses your own provider key or local Ollama and LM Studio. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/whodb/) |

<sub>[Back to contents](#contents)</sub>

## Self-hosted platforms

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [AIGCPanel](https://aigcpanel.com/?utm_source=github) | A desktop digital human studio that runs local models or switches to your own API. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/aigcpanel/) |
| [Bifrost](https://github.com/maximhq/bifrost) | Self-hosted AI gateway with governance and MCP support, sitting in front of the keys you own. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/bifrost/) |
| [Ficelle](https://ficelle.ai/)<br><sub>own licence, paid plans</sub> | Local router that puts free AI models from several providers behind one address on your computer, on your own keys. | Your device | Direct | [Read the code](https://www.byoaik.com/tools/ficelle/) |
| [LiteLLM](https://www.litellm.ai/) | One OpenAI-compatible endpoint in front of a hundred providers, running on keys you hold. | On your own machine, in an environment variable | Direct | [Ran it](https://www.byoaik.com/tools/litellm/) |
| [New API](https://www.newapi.ai) | Self-hosted LLM gateway that fronts your upstream keys with one API. | Your own setup | Direct | [Ran it](https://www.byoaik.com/tools/new-api/) |
| [xiaozhi-esp32-server](https://github.com/xinnan-tech/xiaozhi-esp32-server) | A backend server for ESP32 voice devices that connects to the language models you configure. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/xiaozhi-esp32-server/) |
| [Yuxi](https://xerrors.github.io/Yuxi/) | A self-hosted agent and knowledge platform where you configure your own model providers and keys. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/yuxi/) |
| [Zero1LLM](https://www.zero1llm.ai)<br><sub>closed source, paid plans</sub> | Desktop app that runs open models on your computer, and cloud models on your own key with a paid plan. | Your device | Direct | [Vendor says](https://www.byoaik.com/tools/zero1llm/) |

<sub>[Back to contents](#contents)</sub>

## Team and company tools

| Tool | What it does | Key kept | Requests | How we know |
|---|---|---|---|---|
| [Agent Desk](https://github.com/huabeitech/agent-desk) | Self-hosted AI customer support desk with human handoff, on OpenAI-compatible model access you configure. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/agent-desk/) |
| [Chatwoot](https://www.chatwoot.com) | Self-hosted support and CRM suite whose AI copilot runs on the OpenAI-compatible key you enter yourself. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/chatwoot/) |
| [Keep](https://keephq.dev) | An alert management and AIOps platform that connects to AI backends with your own API key or a local model. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/keep/) |
| [Mattermost Agents](https://github.com/mattermost/mattermost-plugin-agents) | Bring-your-own-LLM copilot for self-hosted Mattermost, including fully local models. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/mattermost-agents/) |
| [Metabase](https://metabase.com) | Open-source BI and analytics tool whose Metabot AI assistant runs on the AI provider key you connect. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/metabase/) |
| [Omni](https://github.com/getomnico/omni) | Self-hosted company AI agent that works across your tools on providers you nominate. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/omni/) |
| [OpenDocuments](https://github.com/joungminsung/OpenDocuments) | Self-hosted RAG search over your company's documents, with a local-LLM path that keeps data on your network. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/opendocuments/) |
| [Relaticle](https://relaticle.com) | Self-hosted AI-native CRM where your team supplies its own Claude, Gemini or OpenAI-compatible key. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/relaticle/) |
| [Twenty CRM](https://twenty.com/) | Open-source, AI-first CRM (Salesforce alternative) with bring-your-own-key AI agents. | Your own setup | Direct | [Read the code](https://www.byoaik.com/tools/twenty-crm/) |

<sub>[Back to contents](#contents)</sub>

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

The list is made from [BYOAIK's open dataset](https://www.byoaik.com/developers/), which you can download as JSON or CSV. It is checked for changes every day. Last changed on 2 January 2027.

The list is licensed under [CC BY 4.0](LICENSE): use it for anything, with credit to BYOAIK.

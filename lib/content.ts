export const guideContent = `
# Your First 90 Minutes with OpenClaw

**The self-hosted AI agent gateway that runs on your machine, in your pocket, 24/7.**

> You already have an AI subscription — ChatGPT Pro, Claude, or similar. This guide turns that subscription into a personal AI agent that works while you sleep, knows who you are, and gets smarter over time. No new subscriptions needed. No data leaving your control.

---

## What You're About to Build

By the end of this guide you'll have:

- ✅ **OpenClaw** running as a background service on your Mac or PC
- ✅ Your **existing AI subscription** powering it (ChatGPT Pro, Anthropic, or API key)
- ✅ A **personal AI agent** with your name, your persona, your memory
- ✅ **Codex** (OpenAI's coding agent) connected and ready to build for you
- ✅ Your agent **backed up to GitHub** with version history
- ✅ **Vercel** for deploying anything your agent builds
- ✅ **Supabase** as your agent's database when you need structured data
- ✅ Memory, skills, and a persona — your agent actually knows *you*

**Time to complete:** ~90 minutes the first time. 20 minutes if you move fast.

---

## The AI Co-Pilot Protocol

Before you start — open your AI chat app (ChatGPT, Claude, etc.) and start a fresh chat. Keep it open the entire time.

**Any time something breaks:**

1. Copy the full error from your terminal
2. Paste into your AI chat: *"I'm setting up OpenClaw following a guide. Here's the error: [paste]. What do I do?"*
3. Paste the fix back into terminal
4. Repeat until it works

This is how you troubleshoot without getting stuck. Your existing AI subscription is your co-pilot for setup.

---

## 1. Prerequisites

**You need:**

- Mac (macOS 12+) or Windows PC with WSL2
- An AI subscription or API key (ChatGPT Pro, Anthropic Claude, Google Gemini, or any OpenAI-compatible provider)
- A GitHub account → [github.com/signup](https://github.com/signup) (free)
- About 2GB of free disk space

**Check if you have Node.js:**

\`\`\`bash
node --version
\`\`\`

If you see \`v22.x.x\` or \`v24.x.x\` — you're good. If not, go to Step 2.

---

## 2. Install Node.js

Node.js is the engine that runs OpenClaw.

**Mac (using nvm — recommended):**

\`\`\`bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
\`\`\`

Close and reopen your terminal, then:

\`\`\`bash
nvm install 24
nvm use 24
node --version
\`\`\`

You should see \`v24.x.x\`. ✅

**Windows — use WSL2. Open PowerShell as Administrator:**

\`\`\`powershell
wsl --install
\`\`\`

Restart. Open "Ubuntu" from the Start menu. Then follow the Mac steps above inside that terminal.

---

## 3. Install OpenClaw

**Mac / Linux / WSL2:**

\`\`\`bash
curl -fsSL https://openclaw.ai/install.sh | bash
\`\`\`

**Windows (PowerShell):**

\`\`\`powershell
iwr -useb https://openclaw.ai/install.ps1 | iex
\`\`\`

**Verify it worked:**

\`\`\`bash
openclaw --version
\`\`\`

You should see a version number. ✅

> **Stuck?** Copy the error → paste into your AI assistant and describe what you were doing.

---

## 4. Connect Your AI Provider

OpenClaw works with every major AI provider. Pick the one you already use.

### Option A — ChatGPT Pro / OpenAI Subscription (Codex OAuth)

OpenAI officially supports using your ChatGPT subscription in external tools like OpenClaw. No extra API charges.

\`\`\`bash
openclaw onboard --auth-choice openai-codex
\`\`\`

A browser window opens → sign in with your ChatGPT account → done. ✅

### Option B — OpenAI API Key

\`\`\`bash
openclaw onboard --openai-api-key "sk-your-key-here"
\`\`\`

Get your key at [platform.openai.com/api-keys](https://platform.openai.com/api-keys).

### Option C — Anthropic Claude

\`\`\`bash
openclaw onboard --auth-choice anthropic
\`\`\`

Get your key at [console.anthropic.com](https://console.anthropic.com).

### Option D — Google Gemini

\`\`\`bash
openclaw onboard --auth-choice google
\`\`\`

Get your key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey).

---

## 5. Run Onboarding

The guided setup wizard. Takes about 3 minutes.

\`\`\`bash
openclaw onboard --install-daemon
\`\`\`

**What each prompt means:**

| Prompt | What to choose |
|--------|---------------|
| QuickStart or Advanced? | **QuickStart** to start |
| Model provider? | Your provider from Step 4 |
| Workspace location | Press Enter (use default) |
| Install as daemon? | **Yes** — runs automatically in background |

**Verify it's running:**

\`\`\`bash
openclaw gateway status
\`\`\`

Should show: \`Gateway listening on port 18789\` ✅

**Open the dashboard:**

\`\`\`bash
openclaw dashboard
\`\`\`

Type "Hello" in the browser chat. If you get a response — you're live. 🎉

---

## 6. Understand the Workspace

Your workspace is the folder where your agent lives. Default: \`~/.openclaw/workspace\`

\`\`\`
~/.openclaw/workspace/
├── SOUL.md          ← Who your agent IS (personality, values, voice)
├── USER.md          ← Who YOU are (agent reads this every session)
├── MEMORY.md        ← Long-term memory (curated, persistent)
├── AGENTS.md        ← How your agent should behave
├── learnings.md     ← Lessons learned over time
└── memory/
    └── YYYY-MM-DD.md  ← Daily session notes
\`\`\`

**Rule: these files ARE your agent's brain.** They survive restarts. They define who your agent is and what it knows about you.

\`\`\`bash
# Open your workspace
open ~/.openclaw/workspace
\`\`\`

---

## 7. Hatch Your Agent (The Dossier Method)

This is where your agent stops being a generic chatbot and starts being *yours*.

### Step 1 — Generate Your Dossier

Open your AI chat (ChatGPT, Claude, or whatever you use) and paste this:

\`\`\`
I'm setting up a local AI agent called OpenClaw on my computer.
I want to create a SOUL.md file that defines my agent's persona.

Based on everything you know about me from our conversations together,
write a dossier for my personal AI assistant. Include:

1. Who I am: my name, what I do, my background and work
2. My working style: when I'm most productive, how I communicate,
   what frustrates me, how I prefer to receive information
3. My current projects and priorities
4. My personal context (only what's relevant to how I work best)
5. How my agent should talk to me — tone, energy, directness level
6. What I need help with most often
7. Things my agent should NEVER do or say

Format this as a SOUL.md markdown file.
\`\`\`

Your AI assistant will generate a custom dossier based on your chat history together. Copy the output.

### Step 2 — Write Your SOUL.md

\`\`\`bash
nano ~/.openclaw/workspace/SOUL.md
\`\`\`

Paste the dossier. Customize anything that's off. Save: \`Ctrl+X\` → \`Y\` → Enter.

### Step 3 — Write Your USER.md

\`\`\`bash
nano ~/.openclaw/workspace/USER.md
\`\`\`

\`\`\`markdown
# USER.md — About [Your Name]

- **Name:** [Your name]
- **What to call me:** [Preferred name or nickname]
- **Role:** [What you do]
- **Location / Timezone:** [City, TZ]
- **Website / Brand:** [If applicable]

## My Work
[Brief description of what you're building or doing]

## Current Priorities
1. [Top priority right now]
2. [Second priority]
3. [Third priority]

## Working Style
[When are you productive? How do you think? What's your communication style?]

## What Works
[What makes you more effective? What kind of help do you actually need?]

## What Doesn't Work
[What slows you down? What shouldn't your agent do?]
\`\`\`

### Step 4 — Verify your agent knows you

In the OpenClaw dashboard, type:

\`\`\`
What do you know about me?
\`\`\`

It should respond with details from your files. ✅

---

## 8. Set Up Memory

Memory is how your agent remembers things across sessions. Without it, every conversation starts fresh.

### File-Based Memory (built-in)

Already working once your workspace is set up. Tell your agent to remember something:

\`\`\`
Remember that my product launch is on [date].
\`\`\`

It writes to \`memory/YYYY-MM-DD.md\`. Reads recent files at the start of each session.

### Supermemory (semantic search)

Lets your agent search through everything it's ever learned.

1. Get a free API key at [supermemory.ai](https://supermemory.ai) → Settings → API Keys
2. Run:

\`\`\`bash
openclaw configure --section supermemory
\`\`\`

3. Enter your API key when prompted. ✅

---

## 9. Install Skills

Skills are pre-built capabilities — like apps for your agent.

\`\`\`bash
# Browse what's available
openclaw skills list

# Install the essentials
openclaw skills install web-search
openclaw skills install weather
openclaw skills install github
\`\`\`

**Optional by platform:**

\`\`\`bash
# Mac users
openclaw skills install apple-notes
openclaw skills install apple-reminders

# Web search (get a free Brave API key at api.search.brave.com)
openclaw configure --section web
\`\`\`

**Check what's installed:**

\`\`\`bash
openclaw skills list --installed
\`\`\`

---

## 10. GitHub — Version Control for Your Agent

GitHub is where your agent config, prompts, and code live — with full history. Think of it as Google Drive for developers, but with an undo button for everything.

### Install GitHub CLI

\`\`\`bash
# Mac
brew install gh

# Ubuntu / WSL2
sudo apt install gh
\`\`\`

### Authenticate

\`\`\`bash
gh auth login
\`\`\`

Choose: **GitHub.com** → **HTTPS** → **Yes (browser)**. Sign in. ✅

### Create Your Agent Repository

\`\`\`bash
mkdir ~/my-agent && cd ~/my-agent && git init
echo "# My OpenClaw Agent" > README.md
git add . && git commit -m "Initial agent setup"
gh repo create my-agent --public --source=. --remote=origin --push
\`\`\`

Your agent is now at: \`github.com/[your-username]/my-agent\` ✅

**Pro tip:** Copy your workspace files into this repo and commit them. Now your agent config is backed up and versioned.

---

## 11. Vercel — Deploy Anything Your Agent Builds

Vercel deploys web apps instantly. Every time you push to GitHub, it auto-deploys. This is how your agent can ship things for you.

### Create Account

Go to [vercel.com](https://vercel.com) → Sign up with GitHub.

### Install CLI & Deploy

\`\`\`bash
npm install -g vercel
vercel login
\`\`\`

To deploy any project:

\`\`\`bash
cd ~/your-project
vercel --prod
\`\`\`

Your project goes live at a URL instantly. ✅

---

## 12. Supabase — Your Agent's Database

Supabase is a free, open-source Postgres database. Use it when your agent needs to store structured data — leads, records, content, anything that goes beyond flat files.

### Create Account + Project

1. Go to [supabase.com](https://supabase.com) → Create account (free tier is generous)
2. **New Project** → name it → set a database password → Create
3. Wait ~2 minutes

### Get Your Keys

Dashboard → **Settings** → **API** → copy:
- **Project URL** → \`https://xxxxx.supabase.co\`
- **anon public key** → starts with \`eyJ...\`

### Add to Your Workspace

\`\`\`bash
nano ~/.openclaw/workspace/.env
\`\`\`

\`\`\`env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=eyJ...your-anon-key...
\`\`\`

Done. Your agent can now read/write structured data. ✅

---

## 13. Connect Codex (OpenAI Coding Agent)

Codex is OpenAI's autonomous coding agent — it writes, edits, and runs code. If you have ChatGPT Pro, you already have access.

\`\`\`bash
openclaw agents add codex
\`\`\`

Choose **openai-codex** → authenticate with your ChatGPT account.

**Test it in the dashboard:**

\`\`\`
Use Codex to write a simple script that [describe what you want built]
\`\`\`

Codex writes it. You review and run it. ✅

---

## 14. Build Your First Workflow

Workflows are saved prompts that trigger repeatable processes. Store them in your workspace.

\`\`\`bash
mkdir -p ~/.openclaw/workspace/workflows
\`\`\`

**Example — Daily Briefing Workflow:**

\`\`\`bash
nano ~/.openclaw/workspace/workflows/daily-briefing.md
\`\`\`

\`\`\`markdown
# Daily Briefing

When I say "morning briefing" or "what's on today", run this:

1. Check my current priorities from USER.md
2. Search for any news relevant to my work/industry
3. Review any tasks or notes from the last 3 days in memory/
4. Give me a focused 5-item list: top priorities, any blockers, and
   one thing I should do in the first hour

Keep it tight — no more than 15 lines total.
\`\`\`

Save any workflow here. Trigger it with a phrase. Your agent will follow the instructions.

---

## 15. Quick Command Reference

\`\`\`bash
# Status & control
openclaw gateway status    # Is it running?
openclaw gateway start     # Start it
openclaw gateway stop      # Stop it
openclaw gateway restart   # After config changes
openclaw dashboard         # Open browser UI

# Configuration
openclaw configure         # Change any setting
openclaw configure --section supermemory
openclaw configure --section web

# Models & auth
openclaw models status     # Check auth / model status
openclaw models auth login --provider openai-codex   # Re-auth ChatGPT
openclaw models auth login --provider anthropic      # Re-auth Claude
openclaw models list       # See all available models

# Skills
openclaw skills list       # Browse skills
openclaw skills list --installed
openclaw skills install [name]

# Agents
openclaw agents list       # See configured agents
openclaw agents add codex  # Add Codex

# Diagnostics
openclaw doctor            # Full health check
openclaw logs --follow     # Watch live logs
\`\`\`

---

## 16. Troubleshooting

**401 / authentication errors:**

\`\`\`bash
openclaw models status
openclaw models auth login --provider [your-provider]
\`\`\`

**Gateway not running:**

\`\`\`bash
openclaw gateway status
openclaw gateway start
\`\`\`

**Something broke badly — start fresh:**

\`\`\`bash
openclaw gateway stop
openclaw onboard
\`\`\`

**For everything else — use the AI co-pilot.**

Copy the error. Open your AI chat. Paste:

> *"I'm setting up OpenClaw on [Mac/Windows/Linux]. Got this error: [paste error]. What's the fix?"*

This resolves 95% of issues without needing to Google anything.

---

## Recommended First Week

| Day | Task |
|-----|------|
| **Day 1** | Complete this guide. Send your first message. |
| **Day 2** | Refine your SOUL.md and USER.md based on how it felt. |
| **Day 3** | Install 2-3 skills. Build your first workflow. |
| **Day 4** | Connect GitHub. Commit your workspace config. |
| **Day 5** | Set up Vercel. Deploy something small. |
| **Day 6** | Try Supabase if you have data to track. |
| **Day 7** | Share what you built. |

---

## Resources

| Resource | Link |
|----------|------|
| OpenClaw Docs | [docs.openclaw.ai](https://docs.openclaw.ai) |
| Community Discord | [discord.gg/clawd](https://discord.com/invite/clawd) |
| Skill Library | [clawhub.com](https://clawhub.com) |
| GitHub CLI | [cli.github.com](https://cli.github.com) |
| Vercel Docs | [vercel.com/docs](https://vercel.com/docs) |
| Supabase Docs | [supabase.com/docs](https://supabase.com/docs) |
| Supermemory | [supermemory.ai](https://supermemory.ai) |

---

## Template Files

After finishing this guide, set up these files in your workspace:

- **SOUL.md** — Generated by your AI assistant (Step 7)
- **USER.md** — Your profile for the agent to read (Step 7)
- **AGENTS.md** — Operating rules for your agent
- **MEMORY.md** — Long-term curated memory (main session only)
- **learnings.md** — Lessons the agent should never forget

Start simple. Add depth over time. The more specific these files are, the better your agent performs.
`;

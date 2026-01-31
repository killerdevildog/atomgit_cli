# AtomGit CLI (amg)

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-22+-green?logo=node.js)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![AtomGit](https://img.shields.io/badge/AtomGit-API%20v5-orange?logo=git)](https://atomgit.com)

> A command-line interface for AtomGit, inspired by [`gh`](https://cli.github.com/) (GitHub), [`cb`](https://codeberg.org) (Codeberg), and [`rad`](https://radicle.xyz/) (Radicle).

Work seamlessly with AtomGit repositories, issues, and pull requests from your terminal.

## ✨ Features

- 🔐 **Authentication** – login/logout with token management
- 📦 **Repository Management** – create, delete, list, and view repos
- 🐛 **Issue Tracking** – list and view issues
- 🔀 **Pull Requests** – list and view PRs
- 🔌 **Raw API Access** – make any API call directly
- ⚙️ **Flexible Config** – env vars, user config, or local `.env`

## 🚀 Installation

```bash
git clone <your-repo-url>
cd atomgit_cli
npm install
npm run build
npm link
```

Now available globally as `amg`, `ag`, or `atomgit`!

## 📖 Quick Start

```bash
# Authenticate (stores token in ~/.config/atomgit-cli/.env)
amg auth login

# Check authentication status
amg auth status

# Create a repository
amg repo create my-project --public

# List your repositories
amg repo list

# Delete a repository
amg repo delete username/repo

# Make raw API calls
amg api /user
```

## 📚 Commands

### 🔐 Authentication
```bash
amg auth login              # Store access token
amg auth logout             # Remove stored token
amg auth status             # Show auth status & username
amg auth token              # Print redacted token
```

### 📦 Repositories
```bash
amg repo create <name> [--public|--private] [-d "description"]
amg repo delete <owner/repo> [--yes]
amg repo list               # List your repositories
amg repo view <owner/repo>  # View repository details
```

### 🐛 Issues
```bash
amg issue list -R owner/repo [--state open|closed|all]
amg issue view <number> -R owner/repo
```

### 🔀 Pull Requests
```bash
amg pr list -R owner/repo [--state open|closed|all]
amg pr view <number> -R owner/repo
```

### 🔌 API
```bash
amg api <endpoint>                    # GET request
amg api <endpoint> -X POST -d '{"key":"value"}'
```

## ⚙️ Configuration

Configuration is loaded from multiple sources (in priority order):

1. **Environment variables**
   ```bash
   export ATOMGIT_ACCESS_TOKEN=your-token-here
   export ATOMGIT_BASE_URL=https://api.atomgit.com  # optional
   ```

2. **User config** (`~/.config/atomgit-cli/.env`)
   ```bash
   ATOMGIT_ACCESS_TOKEN=your-token-here
   ```

3. **Local `.env`** (project directory)
   ```bash
   ATOMGIT_ACCESS_TOKEN=your-token-here
   ```

Credentials are stored securely using the [`conf`](https://github.com/sindresorhus/conf) package.

## 🛠️ Development

```bash
npm run dev -- auth status   # Run without building
npm run build               # Compile TypeScript to dist/
npm run lint                # Run ESLint
```

## 🌐 API

Uses **AtomGit API v5**: `https://api.atomgit.com/api/v5/`

See [AtomGit API Documentation](https://docs.atomgit.com/docs/apis/) for details.

## 📦 Tech Stack

- **TypeScript** – Type-safe development
- **Commander.js** – CLI framework
- **Conf** – User configuration storage
- **Inquirer** – Interactive prompts
- **Ora** – Elegant spinners
- **node-fetch** – HTTP requests
- **dotenv** – Environment loading

## 🤝 Similar Projects

- [`gh`](https://cli.github.com/) – GitHub CLI
- [`cb`](https://codeberg.org) – Codeberg CLI  
- [`rad`](https://radicle.xyz/) – Radicle CLI

## 📄 License

MIT

---

**Made with ❤️ for the AtomGit community**

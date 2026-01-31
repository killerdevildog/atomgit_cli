# AtomGit CLI

A command-line tool to manage AtomGit from your terminal (similar to `gh` for GitHub or `cb` for Codeberg).

## Installation

```bash
npm install
npm run build
npm link  # Makes `atomgit` and `ag` commands available globally
```

## Quick start

```bash
# Authenticate
atomgit auth login --token YOUR_TOKEN
# or use interactive prompt:
atomgit auth login

# Check status
atomgit auth status

# Make API calls
atomgit api /api/v1/user

# List repos
atomgit repo list
```

## Commands

### Authentication
- `atomgit auth login` – store token in user config
- `atomgit auth logout` – remove stored token
- `atomgit auth status` – show authentication status
- `atomgit auth token` – print masked token

### Repositories
- `atomgit repo list` – list your repositories
- `atomgit repo view owner/repo` – view repository details

### API
- `atomgit api <endpoint>` – make authenticated API requests
  - `-X, --method <method>` – HTTP method (default: GET)
  - `-d, --data <json>` – JSON data for POST/PATCH/PUT

## Configuration

Credentials are stored in `~/.config/atomgit-cli/` using the `conf` package with secure permissions.

You can also use environment variables:
- `ATOMGIT_ACCESS_TOKEN` – API token
- `ATOMGIT_BASE_URL` – base URL (defaults to https://atomgit.com)
- `ATOMGIT_DEBUG` – enable debug logging

## Development

```bash
npm run dev -- auth status  # Run without building
npm run build              # Compile TypeScript to dist/
npm run lint               # Run ESLint
```

## Notes

- The API endpoints may vary based on your AtomGit instance. Adjust paths in `src/commands/` as needed.
- Token priority: environment variable → user config → none

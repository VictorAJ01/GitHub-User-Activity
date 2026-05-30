# GitHub User Activity

A simple CLI that fetches a GitHub user's recent activity using the [GitHub API](https://docs.github.com/en/rest) and displays it in the terminal.

Built as part of the [GitHub User Activity project on roadmap.sh](https://roadmap.sh/projects/github-user-activity).

## Features

- Fetches recent public events for any GitHub user
- Displays activity such as pushes, issues, stars, pull requests, and repository creation
- Handles errors gracefully (invalid username, API failures, empty activity)

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)

No external libraries are used — the app relies on Node.js built-in `fetch` and `readline`.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/VictorAJ01/GitHub-User-Activity.git
cd GitHub-User-Activity
```

## Usage

Run the CLI:

```bash
npm start
```

Or directly with Node:

```bash
node index.js
```

When prompted, enter a GitHub username. The app will fetch and print recent activity:

```
GitHub username: kamranahmedse
Fetching activity for user: kamranahmedse...

Output:
- Pushed updates to the 'main' branch in kamranahmedse/developer-roadmap
- Opened an issue in kamranahmedse/developer-roadmap
- Starred kamranahmedse/developer-roadmap
```

## Project Links

- **Project page:** [roadmap.sh/projects/github-user-activity](https://roadmap.sh/projects/github-user-activity)
- **Repository:** [github.com/VictorAJ01/GitHub-User-Activity](https://github.com/VictorAJ01/GitHub-User-Activity)

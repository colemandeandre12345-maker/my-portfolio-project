# DevKnowledge AI

**AI software development assistant**

DevKnowledge AI helps software teams understand and manage their codebases. Developers joining an existing project find the information they need faster.

## The problem

New developers spend a lot of time reading code, learning the system structure and hunting for documentation before they can contribute.

## How it works

1. A developer connects a GitHub repository.
2. The system analyzes the source code and documentation and organizes it for search.
3. Developers ask questions in plain language, for example: "How does user authentication work?", "Which file handles payment processing?", "Where is the database connection configured?"
4. Answers point to the relevant files and code sections.
5. The index updates when the repository changes.

```mermaid
flowchart LR
  A[GitHub repository] --> B[Code and docs analysis]
  B --> C[(Searchable index)]
  D[Developer question] --> E[AI answer engine]
  C --> E
  E --> F[Answer with file references]
  A -->|new commits| B
```

## Features

- Connect GitHub repositories
- Analyze source code and project documentation
- Search code using natural language
- Ask questions about the software architecture
- Identify important files and dependencies
- Generate technical documentation
- Explain selected code sections
- Show references to the original source files
- Track changes when the repository is updated

## Skills demonstrated

- Software engineering
- API integration (GitHub)
- Code analysis
- Database design
- AI development
- Knowledge management

---

[← All projects](../README.md) · Built by Kevin Barber, Software Engineer

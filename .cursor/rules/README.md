# Cursor Rules for React Starter Template

This directory contains rule files that guide Cursor's AI agents when working on this React + TypeScript project. Each .mdc file focuses on a specific aspect of the codebase.

## Rule Files

- project-overview.mdc — General project information and technology stack
- coding-standards.mdc — React and TypeScript coding standards and style guidelines

## How Rules Work

- **alwaysApply: true** — Rules that apply to every file (e.g., project overview, code quality)
- **alwaysApply: false** — Rules that apply only to specific file patterns defined in globs
- **globs** — File patterns that determine when a rule should be considered

## Usage

These rules are automatically picked up by Cursor's AI agents when:

- You use the AI assistant in files matching the glob patterns
- You ask questions about the project
- You request code generation or modifications

The agents will follow these conventions to ensure consistency and best practices across the codebase.

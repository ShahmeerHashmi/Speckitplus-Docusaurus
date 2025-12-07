<!--
SYNC IMPACT REPORT
Version change: N/A → 1.0.0
List of modified principles: N/A (new constitution)
Added sections: I. Library-First Architecture, II. CLI Interface Standard, III. Test-First Development, IV. Integration Testing Priority, V. Simplicity and Minimalism, VI. Mandatory Spec-Driven Development Workflow, Development Standards, Development Workflow
Removed sections: N/A
Templates requiring updates:
  - .specify/templates/plan-template.md ✅ updated to align with new principles
  - .specify/templates/spec-template.md ✅ updated to align with new principles
  - .specify/templates/tasks-template.md ✅ updated to align with new principles
  - .specify/templates/phr-template.md ✅ updated to align with new principles
Follow-up TODOs: None
-->

# Physical AI & Humanoid Robotics Textbook Constitution

## Core Principles

### I. Library-First Architecture
Every feature and concept must start as a standalone, self-contained module; Libraries must be independently testable, well-documented, and have a clear, focused purpose; No organizational-only libraries without clear value proposition.

### II. CLI Interface Standard
Every library and tool must expose functionality via a command-line interface; Follow text in/out protocol: stdin/args → stdout, errors → stderr; Support both JSON and human-readable output formats for maximum interoperability.

### III. Test-First Development (NON-NEGOTIABLE)
Test-driven development is mandatory: Tests written → User requirements approved → Tests fail → Then implement; Red-Green-Refactor cycle strictly enforced for all code changes.

### IV. Integration Testing Priority
Focus areas requiring integration tests include: New library contracts, Contract changes, Inter-system communication, Shared data schemas, and Cross-module dependencies.

### V. Simplicity and Minimalism
Start with the simplest viable solution; Follow YAGNI (You Aren't Gonna Need It) principles; Avoid premature optimization; Complexity must be justified by clear functional requirements.

### VI. Mandatory Spec-Driven Development Workflow
All development must follow the mandatory workflow: specify → plan → task → implement; No code implementation without approved specification and plan; Task-level breakdown required before any implementation begins.

## Development Standards

All code contributions must adhere to strict quality standards: Unit test coverage minimum 80%, Code review by minimum 2 team members, All automated checks must pass, Documentation updates required for all features.

## Development Workflow

The mandatory development workflow is: Specification phase with detailed requirements and acceptance criteria → Architecture and implementation planning → Task breakdown with testable units → Implementation following TDD practices → Code review and merge.

## Governance

This constitution supersedes all other development practices; Amendments require formal documentation, team approval, and migration plan; All PRs and reviews must verify constitution compliance; Complexity must be justified with clear benefits; Use SpecKit+ templates for all development artifacts.

**Version**: 1.0.0 | **Ratified**: 2025-12-07 | **Last Amended**: 2025-12-07

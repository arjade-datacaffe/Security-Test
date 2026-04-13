# Demo Security Scanning

A demo NestJS API showcasing 3-layer security scanning for ISO 27001 compliance.

## Security Layers

### Layer 1 — Local (ESLint)
- Catches security issues as you type in VS Code
- Rules: eval, object injection, regex DoS, unsafe fs operations

### Layer 2 — PR Gate (GitHub Actions)
- Dependency Audit: npm audit across all packages
- Secret Scanning: TruffleHog scans full git history
- CodeQL: Logic-level vulnerability detection
- Semgrep: OWASP Top 10, NestJS security rules

### Layer 3 — Continuous (Dependabot)
- Weekly scans for vulnerable dependencies
- Auto PRs with fixes

## Deliberately Introduced Issues (for demo)
- `src/main.ts` — eval() usage (Layer 1 catches)
- `src/auth/jwt.strategy.ts` — hardcoded JWT secret (Layer 2 catches)
- `axios@1.3.0` — known vulnerable version (Layer 2 catches)
# Security Policy

## Supported Versions

Only the latest version of this project is currently supported.

## Reporting a Vulnerability

If you discover a security vulnerability, please report it privately to the project maintainer.

Do not publish:
- Bot tokens
- Webhook secrets
- Private chat IDs
- Account credentials

## Security Recommendations

- Store credentials using Cloudflare Worker Secrets.
- Never commit real tokens or secrets to GitHub.
- Keep your Worker configuration private.
- Use owner-only access to restrict file transfers.

**Maintainer:** Sabutizer

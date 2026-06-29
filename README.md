# api-customer-facing-changelog-doctor

A zero-dependency CLI that audits customer-facing API changelogs.

It checks dated entries, customer impact, action required, breaking changes, migration links, change categories, API versions, rollout/availability, examples, deprecation/sunset dates, security/privacy notes, status links, subscription channels, plain language summaries, and support paths.

## Quick start

```bash
npx api-customer-facing-changelog-doctor CHANGELOG.md
```

## Checks

- dated entries
- customer impact
- action required / no action required
- breaking changes
- migration/docs/support links
- categories
- API/release version
- rollout and availability
- before/after examples
- deprecation/sunset dates
- security/privacy changes
- incident/status links
- RSS/email/webhook/Slack subscription
- plain customer-facing language
- owner/contact/support path

## CI

```bash
api-customer-facing-changelog-doctor CHANGELOG.md --min-score 85
```

## License

MIT

# Customer-facing API changelog

Subscribe by RSS, email notification, webhook, or Slack. Contact support@example.com; owner: API Platform team.

## 2026-01-15 — API version v2.4 GA rollout

Plain language summary / TL;DR: invoice search is faster and supports more filters.

Category: Added, Changed, Fixed, Deprecated, Security.

Customer impact: affects customers using `/v1/invoices/search`. Availability rollout is gradual by tenant and region, beta first, GA for all regions by 2026-02-01.

Action required: no action required for additive filters. Breaking change: the old `q` parameter is deprecated and will be removed. Deprecation notice starts 2026-01-15; sunset/removal date is 2026-07-15.

Migration guide and documentation link: https://docs.example.com/migrate-invoice-search. For help, contact support.

Before:

```bash
curl '/v1/invoices/search?q=paid'
```

After:

```bash
curl '/v2/invoices?filter=status%20eq%20paid'
```

Security/privacy note: permission checks now require `invoices:read`, reducing accidental access to PII. If you were affected by the January incident, see status page and postmortem.

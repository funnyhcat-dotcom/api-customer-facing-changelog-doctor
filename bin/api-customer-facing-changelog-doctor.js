#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditCustomerFacingChangelogDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-customer-facing-changelog-doctor

Audit customer-facing API changelogs for dates, impact, action required, breaking changes, migration links, rollout, examples, deprecations, subscriptions, and support paths.

Usage:\n  api-customer-facing-changelog-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditCustomerFacingChangelogDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-customer-facing-changelog-doctor: ${e.message}`);process.exit(2)}

# Isolated JavaScript checks

Executed 14 December 2026 using v22.16.0 (Node.js). These checks were added during portfolio preparation and use the actual Code node source from the sanitised exports, with mocked n8n context and synthetic fixtures. They do not execute n8n nodes, API calls, table operations, model inference or final PDF rendering.

| Module | Passed | Total |
| --- | ---: | ---: |
| v0.2 | 9 | 9 |
| v0.4.1 | 4 | 4 |
| v0.4.2 | 5 | 5 |
| v0.5.1 | 5 | 5 |
| Total | 23 | 23 |

## Recorded checks

- PASS: v0.2 nullable fields and empty arrays accepted
- PASS: v0.2 missing required key rejected
- PASS: v0.2 extra key rejected
- PASS: v0.2 invalid age unit rejected
- PASS: v0.2 negative weight rejected
- PASS: v0.2 invalid specialty rejected
- PASS: v0.2 array with number rejected
- PASS: v0.2 missing weight and glucose flagged
- PASS: v0.2 empty source rejected
- PASS: v0.4.1 no stored case rejected
- PASS: v0.4.1 ambiguous lookup rejected
- PASS: v0.4.1 mismatched dataset ID rejected
- PASS: v0.4.1 one valid snapshot accepted
- PASS: v0.4.2 valid educational include accepted without claiming currency
- PASS: v0.4.2 include with unassessed applicability rejected
- PASS: v0.4.2 verified official source without URL/date rejected
- PASS: v0.4.2 current guideline without official verification rejected
- PASS: v0.4.2 exclusion not promoted
- PASS: v0.5.1 minimal stored synthetic case renders draft HTML
- PASS: v0.5.1 wrong dataset ID blocks document
- PASS: v0.5.1 malformed stored snapshot blocks document
- PASS: v0.5.1 non-synthetic flag blocks document
- PASS: v0.5.1 unselected reference blocks document

Re-run from the release directory with `node run_offline_checks.js`. No packages or network access required. See [recorded output](offline_results.json). The local tests are not formal clinical validation or live acceptance tests.

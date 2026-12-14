# Static review | original workflow exports

Review date: 14 December 2026. Scope: JSON structure, source code and graph configuration. No live n8n, OpenAI, PubMed or PDF.co execution was performed for this review.

## Checks performed

All eight exports parsed as JSON. Node names and IDs were unique within each workflow, connection endpoints and group node IDs resolved, embedded schema JSON parsed, and every Code node compiled with the local Node.js JavaScript function parser. Compilation is not runtime execution or a security audit. Counts include sticky notes where present.

| Version | Total nodes | Sticky notes | Code nodes |
| --- | ---: | ---: | ---: |
| v0.1 | 15 | 5 | 1 |
| v0.2 | 15 | 5 | 1 |
| v0.3 | 21 | 6 | 1 |
| v0.4 | 29 | 0 | 12 |
| v0.4.1 | 34 | 0 | 14 |
| v0.4.2 | 28 | 0 | 12 |
| v0.5 | 10 | 0 | 1 |
| v0.5.1 | 10 | 0 | 1 |

## Confirmed implementation features

- v0.1 and v0.2 preserve original source text and route empty input, extraction errors and invalid structure to failure paths. The structured extraction payload expands from 22 to 32 required fields in v0.2. The validator checks types, required keys, vocabulary, age and weight and flags selected gaps. The same schema is present in v0.3.
- v0.3 prepares a structured snapshot and upserts by case ID, routing TEST- dataset IDs to a test table. The status remains pending physician review. Storage failure is explicitly handled.
- v0.4.1 checks ambiguity of case lookup, separates unconfirmed search hypotheses, uses a publication-type primary query and title-keyword fallback, and preserves retrieval metadata. Word overlap is used as a traceability heuristic, not semantic verification.
- v0.4.2 checks reviewer-supplied values, requires URL/date for verified official-source status, handles include/supplementary/exclude/pending decisions, blocks duplicate promotion and records review metadata. Reference selection is not clinical approval.
- v0.5.1 reads stored case and selected include references, checks structure, generates learner and educator HTML, checks selected stored values in the HTML, and gates file generation on document_valid. PDF.co renders the HTML remotely; no LLM is called during this stage.

## Prioritised gaps from code inspection

| Priority | Finding | Suggested action |
| --- | --- | --- |
| High before any real-world use | v0.1–v0.3 set synthetic_case to true unconditionally. Form text asks for synthetic cases but does not detect real patient data. | Keep inputs restricted, authenticate access and establish independent data governance. |
| High before public deployment | Reviewer identifier is self-entered; the exported form does not establish physician identity. | Require authenticated, role-controlled access. |
| High before relying on review updates | v0.4.2 blocks duplicate promotion and logs non-selected decisions; it does not visibly revoke an already promoted reference when a subsequent decision excludes it. | Implement explicit review supersession and test that revoked references cannot render. |
| Medium | v0.4.1 can write unreviewed candidates into the evidence repository when that target is selected; v0.5.1 filters physician_selected/include. | Separate candidate and selected-reference storage by design; verify upsert cannot overwrite selected records. |
| Medium | v0.4.1 lexical overlap does not prove that a finding supports the hypothesis or preserve negation. | Review source evidence and evaluate adversarial/negated examples. |
| Medium | v0.5.1 requires several nonempty learner fields even though extraction allows null/empty values. | Define minimum educational completeness separately from structural validity and test incomplete cases. |
| Medium | v0.5.1 content checks use string presence for enumerated fields rather than checking all stored fields, exact source fidelity or final PDF rendering. Learner leakage checks are substring-based. | Define intended omissions, use field-level comparisons and test rendered PDFs. |
| Medium | v0.5.1 selects only include, not supplementary, despite v0.4.2 permitting supplementary promotion. | Clarify product requirement and test expected reference sections. |
| Medium | PDF rendering relies on an external service; table ID placeholders and original table definitions require configuration. | Document data flow, dependencies and independent test setup. |

These are static findings and proposed improvements, not observed live failures. The historical exports are intentionally preserved rather than silently corrected. Earlier reported case comparisons and the published generated PDF remain separate evidence.

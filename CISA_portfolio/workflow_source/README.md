# CISA | Workflow source release

Portfolio snapshot of eight original n8n workflow exports, v0.1 through v0.5.1. The source is shared for inspection of an experimental synthetic-case educational prototype, not for patient care. The workflows are inactive and are not a turnkey runnable distribution.

## Contents

- Versioned workflow JSON files (CISA_v*.json)
- [Original embedded JSON schemas](SCHEMAS.md)
- [Static review and known implementation gaps](static_review.md)
- [Local isolated JavaScript tests](offline_checks.md)
- [Acceptance test plan](acceptance_tests.md)
- [Configuration and reproduction requirements](setup.md)

## Sanitisation

Removed export-level workflow and version IDs, instance metadata, tags, node credential references and webhook IDs. Replaced original form routes with demonstration routes and five private data-table IDs consistently, including references in JavaScript and expressions. All workflows remain inactive. Pin data is empty. Node IDs, graph connections, group layouts, prompts, schema content and validation logic are preserved, apart from the stated configuration substitutions. The two hard-coded case identifiers in the document settings refer to the already published synthetic demonstration and are retained.

The original exports are retained privately. The public copies have not been imported or executed in n8n after sanitisation. No live service was called during local checks. See setup and validation documentation before attempting a run.

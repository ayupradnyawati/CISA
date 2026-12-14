# Setup and reproduction requirements

The historical workflow exports are intentionally inactive, with private configuration removed. Do not activate them on a public endpoint. Use a separate test environment and synthetic data only.

## Dependencies

- An n8n environment supporting the exported node types and versions (including Data Tables, forms, Code and LangChain information extractor/chat model nodes).
- A configured OpenAI-compatible credential and access to a compatible model. The exported model label is preserved as recorded; availability outside the original gateway is unverified.
- Public NCBI E-utilities for PubMed retrieval (ESearch and ESummary).
- PDF.co community node (`n8n-nodes-pdfco.PDFco Api`) and a configured credential for v0.5/v0.5.1. These workflows send rendered HTML to the external PDF service and download the resulting PDF. No LLM is used in that stage, but it is not an entirely offline workflow.

## Configure data tables

Replace all occurrences of each placeholder with the ID of an appropriate table in your test instance, including within JavaScript and expressions. Create the required columns and types before running. The original table definitions are not part of these workflow exports; the node mappings and code show expected fields but do not constitute a complete table export.

| Placeholder | Logical table |
| --- | --- |
| REPLACE_CASE_TABLE_ID | CISA_Clinical_Cases |
| REPLACE_CASE_TEST_TABLE_ID | Clinical case test table (v0.3 TEST- dataset routing) |
| REPLACE_EVIDENCE_TABLE_ID | CISA_Evidence_References |
| REPLACE_EVIDENCE_TEST_TABLE_ID | CISA_Evidence_References_TEST |
| REPLACE_REVIEW_TABLE_ID | CISA_Evidence_Reviews |

## Suggested sequence

1. Import an individual workflow into a separate test workspace, reconnect credentials and configure table IDs and form routes. Do not activate the form publicly.
2. Use v0.3 to extract and persist a synthetic case. Confirm the stored structured JSON and pending review status. TEST- dataset IDs route to a separate case test table; the retrieval workflow as exported reads the main case table, so use an isolated test instance for cross-module checks.
3. Run v0.4.1 with the exact stored case ID. Use the evidence test table for candidates; inspect retrieval results and provenance.
4. Run v0.4.2 to record the reference review and, if selected, copy the candidate to the evidence repository.
5. Set both case identifiers and the output filenames in v0.5.1 Document Settings. Run the document workflow, inspect the HTML and PDF, and confirm the draft status.

This is a guided inspection sequence, not a verified installation guide. Independent import, execution, table definitions and end-to-end testing remain pending. Historical versions may have incompatible table expectations. Do not replace an existing live workflow with these copies.

# Inspecting the demonstration

This repository is an inspectable portfolio, not a runnable n8n distribution.

1. Read the [submitted narrative](../examples/CISA_D001_09_input.md).
2. Compare the [selected extraction fields](../examples/CISA_D001_09_output_excerpt.json). This is a transcribed subset of the archived v0.2 output, not the complete execution JSON or schema. Later evidence and PDF statuses are not retroactively changed.
3. Review the [paired comparison](../validation/test_results.md).
4. Review the [selected reference record](../examples/CISA_D001_09_evidence.md).
5. Open the [generated PDF](../CISA_D001_09_Clinical_Learning_Document_v0.5.1.pdf).

Full reproduction requires original sanitized n8n workflow exports, exact schema and validator, node dependencies, model configuration, table definitions and environment setup. Do not publish API keys, credentials, private URLs or real patient information.

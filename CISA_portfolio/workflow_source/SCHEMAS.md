# Original schemas

These four JSON schema documents are extracted directly from the informationExtractor nodes, with only JSON formatting changed. They describe the LLM extraction payload, not the complete stored record or the n8n data-table definitions.

- clinical_extraction_v0.1.json: 22 required properties.
- clinical_extraction_v0.2.json: 32 required properties; exactly the same embedded schema is used in v0.3.
- search_concepts_v0.4.json: search concept array.
- search_hypotheses_v0.4.1.json: unconfirmed search hypotheses with supporting findings.

The deterministic JavaScript validators in the workflows apply additional rules beyond these schemas. Structural compliance is not evidence of clinical accuracy.

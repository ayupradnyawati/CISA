# Pending live acceptance tests

Run in an isolated n8n test environment with synthetic data. Record workflow version, execution ID, input, expected result, actual result and evidence. These tests are planned, not passed.

| ID | Scenario | Expected behaviour | Status |
| --- | --- | --- | --- |
| AT01 | Complete synthetic case | Original text retained; structured result checked and stored pending review | Not run |
| AT02 | Incomplete clinical case | Missing values preserved; document gate reports missing required learner sections if applicable | Not run |
| AT03 | Empty or whitespace-only case | Stop before extraction and storage | Not run |
| AT04 | Invalid LLM output | Reject missing/extra keys, types and invalid values; no storage | Not run |
| AT05 | Duplicate or ambiguous case identifier | v0.4.1 stops lookup and requests exact case ID | Not run |
| AT06 | PubMed failure or zero results | No invented references; transparent failure/empty result | Not run |
| AT07 | Invalid review or missing verification URL/date | Review rejected; no promotion | Not run |
| AT08 | Unselected evidence and pending case | Only selected include references appear; clinical review remains pending | Not run |
| AT09 | Wrong case or malformed stored snapshot | Document generation blocked | Not run |
| AT10 | Previously included reference later excluded | Desired future behaviour: revoked reference no longer renders; current export needs review | Not run |
| AT11 | Full sequence without pinned inputs | Traceable extraction, storage, retrieval, selection and PDF from fresh synthetic case | Not run |

# Preliminary evaluation

Archived comparison of v0.1 execution 6 and v0.2 execution 9. These are reported development observations, not an independently repeated evaluation.

| Measure | v0.1 | v0.2 |
|---|---:|---:|
| Structural validation | Passed | Passed |
| Identified extraction omissions | 2 | 0 |
| Duration (seconds) | 8.21 | 7.97 |
| Prompt tokens | 1985 | 2892 |
| Completion tokens | 878 | 1118 |
| Total tokens | 2863 | 4010 |
| Physician review | Pending | Pending |

Both runs used the same narrative according to the report. v0.1 lacked a dataset ID and was matched by content and timing. v0.2 recovered weight and social history, extracted 12 pertinent negatives separately and retained the absence of a documented diagnosis. Total tokens increased approximately 40%. This is one paired case, not an overall accuracy estimate.

## Remaining issues

Recent medication exposure only appears in medication changes, capillary refill categorization needs clarification, final timeline events may be misordered, bedside observations remain in history, muscle grades are free text, missing-information flags can be generic or duplicative, and source date semantics need confirmation.

## v0.5.1

The generated four-page PDF reports structural validation passed, six missing-information items, one physician-selected educational reference, guideline verification not completed, clinical review pending and deterministic rendering from stored data without additional AI calls at document generation.

Next: expand synthetic case coverage, repeat runs, evaluate field-level fidelity and unsupported additions, test failure branches and end-to-end execution, evaluate retrieval relevance and usability.

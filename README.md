# CISA | Clinical Information Structuring Assistant

**Clinical information. Structured data. Continuous learning.**

Made Ayu Dwi Pradnyawati, MD, MScIH

Independent Project | MVP v0.5.1 | December 2026

## About the Project

CISA originated from my desire to support my continuous learning as a physician through a more structured approach to clinical information and scientific literature.

It has evolved into an independent exploration of AI-assisted clinical data structuring, evidence retrieval and controlled document generation, with attention to information fidelity, uncertainty and human oversight.

## CISA in Action

[View the generated Clinical Learning Document (PDF)](CISA_D001_09_Clinical_Learning_Document_v0.5.1.pdf)

The four-page document demonstrates the transformation of a synthetic clinical narrative into structured, traceable and reviewable medical learning material.

| Demonstration | Status |
|---|---|
| Development version | v0.5.1 |
| Dataset case | CISA-D001-09 |
| Structural validation | Passed |
| Missing information flagged | 6 items |
| Clinical review | Pending |
| Guideline verification | Not verified |
| AI calls during document generation | 0 |

## System Architecture


```mermaid
flowchart TD
    A[Synthetic clinical narrative] --> B[LLM-assisted extraction]
    B --> C{Structural validation}
    C -->|Pass| D[Structured clinical data storage]
    C -->|Fail| X[Validation failure path]
    D --> E[PubMed literature retrieval]
    E --> F[Physician reference selection]
    F --> G[Stored reference records]
    D --> H[Deterministic HTML rendering]
    G --> H
    H --> I[Clinical learning PDF]
    I --> J[Clinical review pending]
```

Conceptual component-level architecture through MVP v0.5.1.
## n8n Implementation Evidence

[View versioned n8n workflow screenshots and execution notes](CISA_portfolio/assets/README.md)

The gallery documents the development of CISA from
clinical information extraction to evidence retrieval,
physician review and deterministic document generation.

It includes workflow designs, visible rejection paths
and a v0.5.1 document generation execution.

These records demonstrate prototype implementation,
not formal clinical validation or full end-to-end
reproducibility.

## Technical Documentation

### Clinical Case Demonstration

- [Original synthetic clinical narrative](CISA_portfolio/examples/CISA_D001_09_input.md)
- [Structured JSON output excerpt](CISA_portfolio/examples/CISA_D001_09_output_excerpt.json)
- [Clinical evidence selection record](CISA_portfolio/examples/CISA_D001_09_evidence.md)
- [Generated clinical learning document](CISA_D001_09_Clinical_Learning_Document_v0.5.1.pdf)

### Architecture and Development

- [System architecture](CISA_portfolio/documentation/architecture.md)
- [System requirements](CISA_portfolio/documentation/system_requirements.md)
- [Development history](CISA_portfolio/CHANGELOG.md)
- [Demonstration inspection guide](CISA_portfolio/documentation/reproduction_guide.md)

### Validation and Clinical Safety

- [Preliminary evaluation results](CISA_portfolio/validation/test_results.md)
- [Known limitations](CISA_portfolio/validation/known_limitations.md)

## Workflow Source and Technical Verification

- [Sanitized n8n workflow exports](CISA_portfolio/workflow_source/README.md)
- [Original JSON schemas](CISA_portfolio/workflow_source/SCHEMAS.md)
- [Static technical review](CISA_portfolio/workflow_source/static_review.md)
- [Isolated JavaScript tests](CISA_portfolio/workflow_source/offline_checks.md)
- [Configuration and reproduction guide](CISA_portfolio/workflow_source/setup.md)
- [Live acceptance test plan](CISA_portfolio/workflow_source/acceptance_tests.md)

| Technical verification | Result |
|---|---:|
| Workflow exports parsed | 8/8 |
| Original schemas extracted | 4 |
| JavaScript code nodes compiled | 43/43 |
| Isolated JavaScript tests passed | 23/23 |

Reproduce the isolated tests using Node.js:

```bash
node run_offline_checks.js
```

The tests use synthetic fixtures and mocked n8n context.
Live integration testing and formal clinical validation
remain pending.
## Preliminary Evaluation

| Measure | v0.1 | v0.2 |
|---|---:|---:|
| Identified extraction omissions | 2 | 0 |
| Structural validation | Passed | Passed |
| Execution duration | 8.21 s | 7.97 s |
| Total tokens | 2,863 | 4,010 |

These results represent one paired synthetic case comparison and do not establish overall system accuracy.

## Technology

- n8n workflow automation
- LLM-assisted information extraction
- JSON and structural validation
- n8n Data Tables
- PubMed and NCBI E-utilities
- Deterministic HTML-to-PDF generation
- Human-in-the-loop reference selection

## Clinical Safety and Scope

CISA is an experimental educational prototype developed using synthetic clinical information.

It is not intended for patient care, diagnosis or autonomous clinical decision-making.

Structural validation does not establish clinical validity. Physician reference selection does not establish guideline currency or clinical applicability.

Formal clinical validation and full workflow reproducibility remain future development priorities.

## Author

Made Ayu Dwi Pradnyawati, MD, MScIH

Physician | Clinical AI | Digital Health | International Health

[Connect on LinkedIn](https://www.linkedin.com/in/ayudwipradnya/)

Clinical AI Safety Lab | 2026

# CISA | Clinical Information Structuring Assistant

**Clinical information. Structured data. Continuous learning.**

Independent project by Made Ayu Dwi Pradnyawati, MD, MScIH | MVP v0.5.1 | December 2026

CISA originated from my desire to support my continuous learning as a physician through a more structured approach to clinical information and scientific literature. It has evolved into an exploration of AI-assisted clinical data structuring, evidence retrieval and controlled document generation, with attention to information fidelity, uncertainty and human oversight.

## Demonstration

[Open the generated clinical learning document (PDF)](CISA_D001_09_Clinical_Learning_Document_v0.5.1.pdf)

The four-page document uses synthetic case CISA-D001-09. It separates learner-facing information from AI-inferred concepts, search hypotheses and reviewer metadata. Structural validation passed; clinical review and guideline verification remain pending.

## Architecture

```mermaid
flowchart TD
  A[Synthetic clinical narrative] --> B[LLM-assisted extraction]
  B --> C{Structural validation}
  C -->|Pass| D[Structured case storage]
  C -->|Fail| X[Validation failure path]
  D --> E[PubMed literature retrieval]
  E --> F[Physician reference selection]
  F --> G[Stored reference records]
  D --> H[Deterministic HTML rendering]
  G --> H
  H --> I[Clinical learning PDF]
  I --> J[Clinical review pending]
```

This is a conceptual component-level diagram, not an exact n8n export.

## Explore the project

- [Original submitted synthetic case](examples/CISA_D001_09_input.md)
- [Structured extraction example (selected fields)](examples/CISA_D001_09_output_excerpt.json)
- [Evidence selection record](examples/CISA_D001_09_evidence.md)
- [Preliminary evaluation](validation/test_results.md)
- [Known limitations](validation/known_limitations.md)
- [System requirements](documentation/system_requirements.md)
- [Architecture and implementation](documentation/architecture.md)
- [Demonstration inspection guide](documentation/reproduction_guide.md)
- [Development history](CHANGELOG.md)

## Technology

n8n, LLM-assisted extraction, JSON, structural validation, n8n Data Tables, NCBI E-utilities and deterministic HTML-to-PDF rendering. The document generation stage uses stored data without additional AI calls.

## Scope

Experimental educational prototype using synthetic cases. Not intended for patient care, diagnosis or autonomous clinical decision-making. Structural validity is not clinical validity. Full workflow reproducibility and formal clinical validation remain pending.

## Author

Made Ayu Dwi Pradnyawati, MD, MScIH

[LinkedIn](https://www.linkedin.com/in/ayudwipradnya/)

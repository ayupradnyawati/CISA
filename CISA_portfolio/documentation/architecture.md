# Logical system architecture

The diagram represents component-level flow, not an exact workflow export.

```mermaid
flowchart TD
  A[Synthetic clinical narrative] --> B[Prepare input and extract with LLM]
  B --> C{Structural validation}
  C -->|Pass| D[Prepare review and store case]
  C -->|Fail| X[Validation failure path]
  D --> E[Search hypothesis and PubMed retrieval]
  E --> F[Physician reference selection]
  F --> G[Stored reference records]
  D --> H[Deterministic HTML rendering]
  G --> H
  H --> I[PDF learner case and educator companion]
  I --> J[Clinical review pending]
```

Source facts, AI inference, unconfirmed search hypotheses and reviewer metadata remain distinct. The PDF reports stored clinical JSON and selected reference records as read-only inputs. Reference selection and case approval are distinct. Exact node configuration and failure handling require original exports to verify.

# CISA | Implementation screenshots

Original n8n screenshots captured 14 December 2026. Images document visible workflow configuration and execution state, not formal validation. Purple pinned inputs are visible in several captures.

## v0.1 | Clinical information extraction

![v0.1 | Clinical information extraction](v0.1_clinical_extraction.png)

The displayed path reaches the physician-review queue. Pinned input is visible. This does not establish a fresh live execution.

## v0.2 | Clinical information structuring

![v0.2 | Clinical information structuring](v0.2_clinical_structuring.png)

The screenshot shows a red rejection node and an unexecuted physician-review queue. The reason for rejection is not established by the screenshot.

## v0.3 | Clinical case repository

![v0.3 | Clinical case repository](v0.3_case_repository.png)

The storage and physician-review nodes are visible but not executed in this displayed run. The rejection node is red. This image documents the design, not successful storage.

## v0.4 | Clinical evidence retrieval

![v0.4 | Clinical evidence retrieval](v0.4_evidence_retrieval.png)

The displayed workflow includes request checking, search concept selection, PubMed search and reference storage. Green checks are visible, with pinned input. The image does not independently establish a fresh live API call.

## v0.4.2 | Physician evidence review

![v0.4.2 | Physician evidence review](v0.4.2_physician_evidence_review.png)

The displayed path checks the review and source, then records the decision and promotes the reference. Pinned input is visible. Reference selection is not clinical case approval.

## v0.5 | Clinical learning document generator

![v0.5 | Clinical learning document generator](v0.5_document_generator.png)

The displayed true branch reaches HTML and PDF production. The block-document-generation branch is visible but not executed. This is v0.5, not v0.5.1.

## v0.5.1 | Document generation execution details

![v0.5.1 | Document generation execution details](v0.5.1_document_execution.png)

The execution panel reports success in 8.446 s, document_valid=true, one reference (PMID 42033803), and pending physician review. The visible content checks concern stored values, not independent clinical validity. Browser address and account sidebar were cropped for public sharing.


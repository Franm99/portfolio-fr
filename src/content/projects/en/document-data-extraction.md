---
title: 'AI data extraction from invoices and quotes'
summary: 'Production pipeline that extracts line items from documents of up to 20 pages and 150 products. Processing time dropped from about 30 to 5 minutes per document.'
category: work
period: 'ITAM Solutions · 2024 – present'
stack: ['Python', 'Azure Document Intelligence', 'FastAPI', 'Donut', 'Ollama', 'MLOps']
order: 1
featured: true
translationKey: document-extraction
---

> Case study with no client code or data.

## Problem

Consultants at ITAM Solutions had to copy line items from invoices and quotes by hand. Documents run up to 20 pages and 150 products, and each one took about 30 minutes to process.

## Options considered

- **Local LLMs** with Ollama. Vast.ai was also considered.
- **Multimodal document models** from Hugging Face. I worked mostly with Donut. LayoutLM was ruled out because of its non-commercial license.
- **Azure Document Intelligence**, a managed service.

## Decision

I chose Azure Document Intelligence for production.


## Feedback loop

I designed an MLOps feedback loop on Azure:

1. User corrections come in through the API.
2. They go through a *human-in-the-loop* review before entering the data.
3. They are stored in versioned training and evaluation datasets.
4. Metrics are tracked per document category, and the model is selected through *composed models*.

## Outcome

Consultants' processing time dropped from **about 30 to 5 minutes per document**.

# uspto-odp

TypeScript types and data derived from the [USPTO Open Data Portal (ODP)](https://data.uspto.gov/) API and USPTO bulk data.

## What's here

- **Types** — TypeScript definitions for ODP API responses: patent file wrapper data, application metadata, assignments, attorneys, continuity data, file history events, and more.

- **Event codes** — A set of USPTO event codes extracted from real file histories across the entire USPTO patent corpus. Because they were pulled from actual application histories rather than an official reference list, many of these codes are likely outdated or no longer in active use.

- **Patent Id Formatters ** - Various functions to normalize and formatting or patent identifiers (e.g., Application Id, Epo Id, Patent Id).  

## Roadmap

- More file-history-derived data will be layered onto the event codes over time, with the goal of generating custom docketing rules from an application's actual event history.



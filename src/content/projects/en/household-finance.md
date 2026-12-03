---
title: 'Household finance app'
summary: 'Mobile app my partner and I use daily to track our accounts, cash and savings. The business logic lives in PostgreSQL.'
category: side
stack: ['PostgreSQL', 'PL/pgSQL', 'Supabase', 'React', 'TypeScript', 'Tailwind', 'Capacitor']
order: 11
translationKey: finance-app
---


## What it is

A mobile app my partner and I use daily to track our accounts, cash and savings. It is built with **React**, **TypeScript** and **Tailwind**, packaged for Android with **Capacitor**, on a shared **Supabase/PostgreSQL** backend.

## The logic lives in the database

- **Transactional PL/pgSQL functions** keep balances consistent when operations are edited, merged or deleted.
- Recurring operations.
- Row-level security (**RLS**).
- **Versioned migrations** that track the app's evolution.

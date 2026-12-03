---
title: 'Desktop app to run a gym'
summary: 'Built for a gym owner with no technical background, from requirements to delivery in less than two months. In production at two gyms.'
category: side
period: '2026'
stack: ['Python', 'PyQt5', 'SQLite', 'pytest', 'PyInstaller', 'Inno Setup']
order: 10
featured: true
translationKey: gym-app
---

## Problem

The owner of a local gym, with no technical background, tracked members and payments in spreadsheets that had become inconsistent over the months.

## What I built

A desktop app in **Python**, **PyQt5** and **SQLite**, from requirements to delivery in less than two months. It handles:

- Members and their monthly status.
- Payments and debt settlement.
- Invoice generation.

## Deployment

- Separate installers for **Windows 11 and Windows 7**, with PyInstaller, Inno Setup and code signing.
- Tested in VirtualBox virtual machines before installing them.

## Data and tests

- I migrated months of inconsistent spreadsheets with consolidation scripts.
- **70+ automated tests** with pytest cover billing, monthly renewals and data import.

## Outcome

It is in production at **two gyms**.


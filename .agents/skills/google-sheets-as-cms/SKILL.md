---
name: google-sheets-as-cms
description: Use when building a website or app that needs a lightweight CMS backed by Google Sheets, especially for non-technical content editors like student clubs or small organizations
---

# Google Sheets as CMS

## Overview

Use Google Sheets as a free, zero-auth headless CMS. Content editors update a spreadsheet; the app fetches CSV via the public gviz endpoint. No API keys needed.

**Core principle:** Publish the sheet to web, fetch as CSV, parse with papaparse, and cache with ISR/revalidation.

## When to Use

- Non-technical editors need to manage content (club news, events, team members)
- Budget is zero (no Contentful, Sanity, etc.)
- Content structure is flat/tabular
- Read-only public data (no write-back needed)

**Don't use when:**
- Data requires authentication or write access
- Complex relational data (use a real database)
- High-frequency updates needed (<60s latency)

## Core Pattern

### 1. Sheet Setup
- Create Google Sheet with **named tabs** (e.g., `News`, `Events`, `Committee`)
- Row 1 = headers matching your TypeScript interface fields
- **Publish to web:** File → Share → Publish to web → Entire Document → CSV

### 2. Fetch Endpoint (no API key needed)

```typescript
const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;
```

### 3. Implementation Pattern

```typescript
import Papa from 'papaparse';

async function fetchSheetData<T>(sheetName: string): Promise<T[]> {
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;

  const response = await fetch(url, {
    next: { revalidate: 60 }, // ISR: refresh every 60s
  });

  if (!response.ok) return [];

  const csv = await response.text();

  // Guard: unpublished sheets return HTML login page
  if (csv.trim().startsWith('<!DOCTYPE html>')) return [];

  return new Promise((resolve) => {
    Papa.parse(csv, {
      header: true,
      skipEmptyLines: true,
      complete: (r) => resolve(r.data as T[]),
      error: () => resolve([]),
    });
  });
}
```

## Quick Reference

| Step | Action |
|------|--------|
| Sheet ID | Extract from URL: `docs.google.com/spreadsheets/d/SHEET_ID/edit` |
| Publish | File → Share → Publish to web → CSV |
| Tab name | Must match `sheet=` parameter exactly (case-sensitive) |
| Caching | Use `next: { revalidate: N }` for ISR |
| HTML guard | Check for `<!DOCTYPE html>` (unpublished sheet) |
| Mock data | Always include fallback mock data for local dev |
| Types | Define interfaces matching sheet column headers |

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| Sheet not published → fetch returns HTML | Publish to web as CSV first |
| Column names with spaces → undefined fields | Use exact header names in interface or rename headers |
| No mock data → broken local dev | Always provide fallback mock data when `SHEET_ID` is unset |
| Forgetting `encodeURIComponent` on tab name | Thai/Unicode tab names will break without encoding |
| No error handling → app crashes on network issues | Wrap in try/catch, return empty array |
| Using Google Sheets API (requires key) | Use the gviz CSV endpoint instead — zero config |

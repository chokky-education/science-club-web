# Google Sheets CMS Setup Guide

## 1. Create the Google Sheet

Create a new Google Sheet with **three tabs** (exact names matter):

| Tab Name | Column Headers |
|----------|---------------|
| `News` | `id`, `title`, `date`, `excerpt`, `content`, `imageUrl`, `category` |
| `Events` | `id`, `title`, `date`, `location`, `description`, `registrationUrl`, `imageUrl` |
| `Committee` | `id`, `name`, `role`, `imageUrl` |

> **Important:** Row 1 must be column headers. Data starts at row 2.

## 2. Publish to Web

1. Open your Google Sheet
2. Go to **File → Share → Publish to web**
3. Select **Entire Document** → **CSV**
4. Click **Publish**

## 3. Get the Sheet ID

From the sheet URL:
```
https://docs.google.com/spreadsheets/d/1aBcDeFgHiJkLmNoPqRsTuVwXyZ/edit
                                       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
                                       This is your SHEET_ID
```

## 4. Configure Environment

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Paste your Sheet ID into `GOOGLE_SHEET_ID`
3. Set `USE_MOCK_DATA=false`
4. Restart the dev server: `npm run dev`

## 5. Category Values (News)

Use these categories for consistent filtering:
- `Academic` — Exam info, study resources
- `Activity` — Club activities, social events
- `PR` — Public relations, announcements
- `Workshop` — Workshops, seminars

## 6. Image URLs

For `imageUrl` columns, use direct image URLs. Good free sources:
- [Unsplash](https://unsplash.com) — append `?q=80&w=800&auto=format&fit=crop`
- [DiceBear](https://api.dicebear.com) — for avatar placeholders (Committee tab)

# Science Club Website Design

## Overview
A scalable, low-maintenance website for the University Science Student Club. The platform serves as a central hub (Dashboard) for students to access news, event calendars, and important links without requiring authentication. To ensure long-term maintainability for rotating student committees, the system uses a Headless architecture powered entirely by the Google Ecosystem for its backend.

## Architecture & Tech Stack
- **Frontend Framework:** Next.js (React) configured for Static Site Generation (SSG) or Incremental Static Regeneration (ISR).
- **Styling:** Tailwind CSS v4 with `shadcn/ui` for a modern, accessible, and fast-to-develop design system.
- **Backend / Database:** Google Sheets API. The club committee updates a central Google Sheet (e.g., News tab, Events tab), which acts as the Headless CMS.
- **Forms & Registration:** Google Forms. All event registrations and feedback submissions are handled via external Google Forms, minimizing backend complexity.
- **Hosting & CI/CD:** Vercel. Ensures blazing-fast content delivery and automated deployments when the code (or potentially data via Webhooks) changes.

## Authentication Strategy
**Open Access (No Login Required)**
The website is completely public to reduce friction. Any user can view news, check the calendar, and access resources. Authentication is only required when the user interacts with external tools (e.g., signing into Google to fill out a registration form or logging into Facebook to message the club page).

## Key Features & Page Structure

### 1. Homepage (Dashboard)
- **Hero Section:** Engaging welcome message and primary Call to Action (CTA).
- **Quick Links:** Fast access to frequent destinations (e.g., "Registration Open Now", "Exam Archives").
- **Latest News Summary:** Top 3-5 recent announcements pulled from Google Sheets.
- **Upcoming Events:** A mini-calendar or list view of the next few events.

### 2. About Us
- **Club Information:** History, vision, and mission.
- **Organization Chart:** Display of current committee members, photos, and roles (data structured in Google Sheets for easy annual updates).

### 3. News & Announcements
- **Feed:** A comprehensive list of all news items, filterable by categories (e.g., Academic, Activity, PR).
- **Detailed View:** Full text and images for specific announcements.

### 4. Events Calendar
- **Interactive Calendar:** A grid or list displaying all academic year events.
- **Registration Flow:** Each event card contains details and a direct link out to its respective Google Form for registration.

### 5. Contact & Q&A
- **Location & Socials:** Physical office location, email, and social media links.
- **Suggestion Box:** A link to a Google Form for anonymous or trackable feedback.
- **Q&A Routing:** A clear redirect to the club's Facebook Page/Messenger for personalized inquiries or real-time support.

## Data Flow Diagram
1. **Content Creators (Committee):** Add/edit rows in the "Science Club CMS" Google Sheet.
2. **Build Process:** Next.js fetches data from the Google Sheets API during build time (or via ISR).
3. **End Users (Students):** View the statically generated, lightning-fast pages.
4. **Interaction:** Students click "Register" -> Redirected to Google Form -> Data saves to a separate private Google Sheet for the specific event.

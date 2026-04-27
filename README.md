# RevDesk CRM & Support Hub

RevDesk CRM & Support Hub is a frontend portfolio project designed for sales teams, customer support teams, and HubSpot-powered marketing operations.

The project demonstrates how a modern frontend developer can build clean, responsive, interactive, and business-focused interfaces using:

- HTML
- Tailwind CSS
- JavaScript
- HubSpot-ready theme and module structure

The goal of this project is to show strong frontend development skills while also demonstrating how frontend work supports real business workflows such as lead capture, CRM handoff, sales pipeline tracking, support ticket management, and customer service operations.

---

## Live Project Pages

The project includes four main frontend pages:

| Page | Purpose |
|---|---|
| `index.html` | Public landing page for RevDesk |
| `sales.html` | CRM-style sales dashboard |
| `support.html` | Customer support ticket dashboard |
| `hubspot.html` | HubSpot integration explanation page |

---

## Project Purpose

This project was created as a portfolio piece for a frontend development role requiring knowledge of:

- HTML
- CSS
- JavaScript
- HubSpot
- Frontend performance
- Reusable components
- Impressive UI design

The project focuses on a realistic business use case: helping sales and support teams work from one connected frontend experience.

---

## Main Features

### Homepage

The homepage introduces the product and shows a polished marketing landing page.

Features include:

- Responsive navigation
- Hero section
- Sales and support value proposition
- Feature cards
- HubSpot-style lead capture section
- Testimonials
- Final CTA section
- Footer

---

### Sales Dashboard

The sales dashboard demonstrates JavaScript-powered frontend logic.

Features include:

- CRM-style dashboard layout
- KPI cards
- Sales pipeline stages
- Dynamic lead rendering
- Search functionality
- Status filtering
- Lead detail modal
- Responsive table and mobile card layout

---

### Support Desk

The support dashboard demonstrates customer service workflows.

Features include:

- Support ticket cards
- Search functionality
- Status filtering
- Priority filtering
- FAQ accordion
- Support request form
- Responsive dashboard layout

---

### HubSpot Integration Page

The HubSpot page explains how the frontend connects to real CRM and CMS workflows.

Features include:

- HubSpot form embed placeholder
- CRM field mapping table
- HubSpot workflow explanation
- Reusable module plan
- HubSpot theme architecture explanation

---

## Technologies Used

### HTML

Used for semantic page structure, accessible forms, navigation, tables, and dashboard layouts.

### Tailwind CSS

Used for fast styling, responsive layouts, spacing, cards, buttons, and consistent UI design.

### JavaScript

Used for:

- Mobile navigation
- Form success messages
- Dynamic rendering of sales leads
- Dynamic rendering of support tickets
- Search filters
- Status filters
- Priority filters
- Lead detail modal
- FAQ accordion

### HubSpot

The project includes a `hubspot-theme` folder that shows how the static frontend can be adapted into HubSpot CMS.

The HubSpot-ready structure includes:

- Theme settings
- Base layout
- Page template
- Reusable modules
- Module fields
- Module HTML
- Module CSS
- Module JavaScript

---

## Design System

The visual design is inspired by modern CRM and support dashboard interfaces.

The main theme uses:

| Use | Color |
|---|---|
| Primary green accent | `#57B881` |
| Accent hover | `#449D6C` |
| Deep navy sidebar | `#17384D` |
| Dark navy | `#102B3C` |
| App background | `#F3F5F7` |
| Card background | `#FFFFFF` |
| Muted surface | `#EEF2F4` |
| Primary text | `#253746` |
| Muted text | `#6F8090` |
| Alert red | `#EA7C7C` |

The design system includes reusable classes for:

- Buttons
- Cards
- Badges
- Inputs
- Panels
- Chips
- Icon tiles

---

## Folder Structure

```txt
revdesk-crm-support-hub/
│
├── public/
│   ├── index.html
│   ├── sales.html
│   ├── support.html
│   ├── hubspot.html
│   └── assets/
│       ├── css/
│       │   └── main.css
│       └── js/
│           └── main.js
│
├── src/
│   ├── input.css
│   └── js/
│       ├── main.js
│       ├── data.js
│       └── components/
│
├── hubspot-theme/
│   ├── theme.json
│   ├── fields.json
│   ├── templates/
│   │   ├── layouts/
│   │   │   └── base.html
│   │   └── pages/
│   │       └── home.html
│   ├── modules/
│   │   ├── hero-section.module/
│   │   ├── stats-cards.module/
│   │   └── hubspot-form-card.module/
│   └── assets/
│       ├── css/
│       └── js/
│
├── docs/
│   └── interview-walkthrough.md
│
├── package.json
├── README.md
└── .gitignore
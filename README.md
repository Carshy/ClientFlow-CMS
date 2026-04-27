# RevDesk — Internal Sales and Customer Operations Dashboard

RevDesk is a real-world frontend portfolio project designed as an internal business operations dashboard for sales teams, customer support agents, customer success teams, and operations managers.

The project demonstrates how frontend development can support real business workflows such as lead tracking, sales follow-up, pipeline visibility, support ticket management, customer risk monitoring, SLA tracking, and HubSpot-connected workflows.

---

## Project Purpose

RevDesk was built to show practical frontend development skills using:

- HTML
- Tailwind CSS
- JavaScript
- HubSpot-ready architecture

The project is designed for a business that wants to improve how internal teams manage leads, customers, support issues, and account risks from one connected dashboard.

Instead of being only a visual landing page, RevDesk focuses on **business functionality and operational impact**.

---

## Business Goal

The goal of RevDesk is to help internal teams:

- Respond to new leads faster
- Track sales opportunities more clearly
- Prevent missed follow-ups
- Prioritize high-value customers
- Manage customer support tickets
- Identify SLA risks
- Protect customer retention
- Improve sales and support handoff
- Give managers better visibility into revenue and customer risk

---

## Real-World Business Problem

Many growing businesses face these challenges:

- Website leads come in but sales teams respond late.
- Sales reps do not always know which leads are urgent.
- Managers cannot easily see pipeline risk.
- Support teams handle tickets without enough customer context.
- High-value customers may not be prioritized correctly.
- Sales and support teams work in separate systems.
- Customer issues may not be connected to account value or retention risk.
- Marketing teams may struggle to connect campaigns to qualified leads.

RevDesk addresses these challenges by creating a shared visibility layer for sales, support, and customer management teams.

---

## Main Pages

| Page | Purpose |
|---|---|
| `index.html` | Business-focused homepage explaining the internal operations platform |
| `sales.html` | Sales operations dashboard for lead tracking and pipeline visibility |
| `support.html` | Customer support dashboard for tickets, SLA risk, and account impact |
| `hubspot.html` | HubSpot workflow page showing CRM, form, ticket, and CMS integration thinking |

---

## Key Features

### Homepage

The homepage explains the business value of RevDesk as an internal operations dashboard.

Features include:

- Responsive navigation
- Business-focused hero section
- Operational impact metrics
- Real-world sales and support scenarios
- Feature cards
- HubSpot-connected lead capture form
- Strong call-to-action section
- Footer

---

### Sales Operations Dashboard

The sales dashboard helps internal sales teams manage leads and opportunities.

Features include:

- Pipeline value overview
- New qualified leads
- Conversion rate
- Missed follow-up risk
- Pipeline stage cards
- Dynamic lead table
- Mobile lead cards
- Search functionality
- Status filtering
- Lead detail modal
- Assigned sales rep
- Lead urgency
- Customer segment
- Next action
- Business impact note

Business value:

- Helps sales reps prioritize high-value leads.
- Helps managers see revenue exposure.
- Reduces missed follow-ups.
- Improves sales accountability.

---

### Customer Support Dashboard

The support dashboard helps customer support teams manage customer issues based on business risk.

Features include:

- Open ticket count
- Resolved ticket count
- SLA risk indicator
- Customer satisfaction metric
- Dynamic ticket cards
- Ticket search
- Status filtering
- Priority filtering
- Customer tier
- Account value
- Assigned support agent
- Business impact summary
- FAQ accordion
- Support request form

Business value:

- Helps support teams prioritize urgent customer issues.
- Helps managers identify customers at risk.
- Improves escalation decisions.
- Protects high-value accounts from churn.

---

### HubSpot Workflow Page

The HubSpot page explains how the frontend connects to CRM and service workflows.

Features include:

- HubSpot form embed placeholder
- CRM field mapping table
- Lead-to-contact workflow explanation
- Sales task workflow explanation
- Support ticket workflow explanation
- SLA risk workflow explanation
- HubSpot CMS module plan

Business value:

- Shows how website forms become CRM records.
- Shows how sales and support teams can act on customer data.
- Shows how HubSpot can connect marketing, sales, support, and management visibility.

---

## Real-World Use Cases

### Use Case 1: Website Lead Becomes a Sales Opportunity

A potential customer submits a demo request through a HubSpot form.

RevDesk helps the business see:

- Who submitted the request
- Which company they represent
- Where the lead came from
- Estimated deal value
- Assigned sales representative
- Lead urgency
- Next follow-up action

Business impact:

- Faster lead response
- Better sales ownership
- Fewer missed opportunities
- Higher chance of conversion

---

### Use Case 2: Customer Support Issue Affects Revenue

An existing customer reports a critical product or billing issue.

RevDesk helps the support team see:

- Ticket priority
- Customer tier
- Account value
- SLA risk
- Assigned support agent
- Business impact

Business impact:

- Faster escalation
- Better support prioritization
- Improved customer satisfaction
- Lower churn risk

---

### Use Case 3: Sales and Support Work from Shared Customer Context

A customer first appears as a sales lead and later becomes a support account.

RevDesk helps teams connect:

- Sales opportunity
- Customer account
- Support ticket
- Account value
- Retention risk
- Manager visibility

Business impact:

- Sales and support stop working in silos.
- Customer success can identify at-risk accounts.
- Managers can make better decisions.

---

## Technologies Used

### HTML

Used for:

- Semantic page structure
- Navigation
- Dashboard layouts
- Forms
- Tables
- Cards
- Modals
- Accessible content structure

### Tailwind CSS

Used for:

- Responsive layouts
- Dashboard cards
- Buttons
- Badges
- Inputs
- Sidebar layouts
- Utility-based styling
- Fast interface development

### JavaScript

Used for:

- Mobile navigation
- Dynamic lead rendering
- Dynamic ticket rendering
- Search functionality
- Status filtering
- Priority filtering
- Lead detail modal
- FAQ accordion
- Form success messages

### HubSpot

Used conceptually and structurally through:

- Form embed placeholder
- CRM field mapping
- HubSpot workflow explanation
- HubSpot-ready theme folder
- Reusable CMS module structure
- Editable module fields

---

## Design System

The design is inspired by real internal CRM and customer support dashboards.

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

Reusable UI classes include:

```txt
.btn-primary
.btn-secondary
.card-soft
.panel-dark
.theme-chip
.theme-input
.badge-success
.badge-danger
.icon-tile-green
.icon-tile-navy
```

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
│       └── main.js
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
```

---

## How to Run the Project

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the project in the browser:

```txt
http://localhost:5173
```

Open individual pages:

```txt
http://localhost:5173/index.html
http://localhost:5173/sales.html
http://localhost:5173/support.html
http://localhost:5173/hubspot.html
```

---

## Important JavaScript Note

The browser reads JavaScript from:

```txt
public/assets/js/main.js
```

The source file you edit is:

```txt
src/js/main.js
```

After editing `src/js/main.js`, run:

```bash
cp src/js/main.js public/assets/js/main.js
```

Then refresh the browser.

---

## Build for Production

Run:

```bash
npm run build
```

This generates optimized CSS inside:

```txt
public/assets/css/main.css
```

---

## HubSpot Readiness

The project includes a starter HubSpot theme structure inside:

```txt
hubspot-theme/
```

This folder demonstrates how the static frontend can be adapted into HubSpot CMS.

It includes:

- `theme.json`
- `fields.json`
- Base layout
- Homepage template
- Hero section module
- Stats cards module
- HubSpot form card module

This shows that the project can support editable CMS sections where marketers or business users can update content without touching code.

---

## Performance Considerations

The project was designed to remain lightweight and maintainable.

Performance-focused decisions include:

- Plain HTML instead of a heavy frontend framework
- Tailwind CSS for fast and consistent styling
- Minimal vanilla JavaScript
- Reusable UI classes
- Responsive layout
- No unnecessary external libraries
- Simple DOM-based rendering
- Clean folder structure

---

## Accessibility Considerations

The project includes:

- Semantic HTML sections
- Clear button labels
- Form labels
- Responsive navigation
- Keyboard-close behavior for the lead modal
- Strong visual contrast
- Readable spacing and typography

---

## Business Impact Summary

RevDesk demonstrates how frontend development can support real business functionality.

The system helps businesses:

- Improve lead response time
- Increase sales accountability
- Track pipeline value
- Reduce missed follow-ups
- Prioritize high-value customers
- Reduce SLA risk
- Improve support escalation
- Protect customer retention
- Connect HubSpot forms to internal team workflows
- Give managers better operational visibility

---

## Interview Explanation

A strong way to explain the project:

> RevDesk is an internal sales and customer operations dashboard. I built it to show how frontend development can support real business workflows such as lead capture, sales follow-up, support ticket management, SLA risk tracking, customer retention monitoring, and HubSpot CRM integration. The project uses HTML for structure, Tailwind CSS for responsive design, JavaScript for interactivity, and a HubSpot-ready theme structure for CMS and CRM workflows.

---

## Possible Future Improvements

Future improvements could include:

- Connect forms to a real HubSpot portal
- Use real HubSpot form IDs
- Add chart visualizations
- Add authentication mockup
- Add role-based dashboards for sales reps, support agents, and managers
- Add local storage for saved tickets and leads
- Add backend API integration
- Add dark mode
- Add automated testing
- Add Lighthouse performance screenshots
- Deploy publicly on Netlify, Vercel, or GitHub Pages

---

## Author

Built as a frontend and HubSpot development portfolio project.
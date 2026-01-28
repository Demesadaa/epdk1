# Server Availability Report

Variant: Report

## Task Status
Completed

## Functional Requirements
- Display a list of servers with ID, name, IP, status, uptime, and SLA.
- Filter servers by status (online, offline, maintenance).
- Search servers by name or IP.
- Refresh the report to update the displayed timestamps.

## Non-Functional Requirements
- Semantic HTML structure with meaningful tags and table semantics.
- Responsive layout for desktop and mobile screens.
- Maintainable styling in a separate CSS file using classes.
- JS events must change the page behavior (filter/search/refresh).

## Page Design (Schema)
- Header: report title, subtitle, and task status card with last-updated time.
- Controls: status dropdown, search input, and refresh button.
- Report Table: caption, column headers, and data rows with status badges.
- Footer: reporting unit and audit timestamp.

## Self-Evaluation (Max 30 Points)
- Functional requirements: 5/5
- Non-functional requirements: 5/5
- Page design: 5/5
- HTML (semantic + classes): 5/5
- CSS (external + class mapping): 5/5
- JS events (affect functionality): 5/5
Total: 30/30

## Files
- `index.html`
- `style.css`
- `script.js`

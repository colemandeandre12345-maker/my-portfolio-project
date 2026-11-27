# WorkFlowPro

**Business process automation platform**

WorkFlowPro helps companies manage everyday business processes. It brings emails, spreadsheets and manual approvals into one system.

## The problem

Many companies still run expense approvals, purchase requests, leave and document reviews through emails and spreadsheets, so requests stall and nobody knows their status.

## How it works

1. A company creates an account and adds its employees with roles.
2. Managers build workflows for tasks such as expense approvals, purchase requests, employee leave and document reviews.
3. When someone submits a request, the system sends it automatically to the right person for approval.
4. Approvers approve or reject, and everyone involved gets an email notification.
5. Employees track status without chasing anyone, and every decision is kept in the approval history.

```mermaid
flowchart LR
  A[Employee submits request] --> B{Workflow rules}
  B --> C[Manager approval]
  C -->|approved| D[Finance approval]
  C -->|rejected| F[Notify employee]
  D --> E[Approved]
  E --> F
  C & D --> G[(Approval history)]
```

## Features

- Create and manage company accounts
- Add employees and assign roles
- Build custom approval processes
- Submit expense and purchase requests
- Approve or reject requests
- Send automatic email notifications
- Track pending and completed tasks
- View reports showing team activity
- Keep a complete history of approvals

## Skills demonstrated

- Backend development
- Database design
- User permissions
- Workflow automation
- Full-stack application development

---

[← All projects](../README.md) · Built by Kevin Barber, Software Engineer

# SentinelOps AI

**Smart system monitoring platform**

SentinelOps AI helps companies monitor their software systems, websites and APIs. It checks whether systems are working correctly and alerts developers when something goes wrong.

## The problem

When a website or API becomes slow or stops working, the team needs to know right away, and then work out why it happened. Finding out from customers is too late, and digging through logs by hand is slow.

## How it works

1. A company adds its websites and API endpoints to the platform.
2. The system checks each service on a schedule and measures whether it is online and how fast it responds.
3. If a service becomes slow or stops working, the platform creates an incident and emails the development team.
4. AI analyzes the related error logs and suggests possible causes.
5. Every incident and its resolution is kept in a history the team can review.

```mermaid
flowchart LR
  A[Websites and APIs] -->|scheduled checks| B[Monitor]
  B -->|slow or down| C[Incident]
  C --> D[Email alert to team]
  C --> E[AI log analysis]
  E --> F[Suggested causes]
  C --> G[Incident history]
```

## Features

- Monitor websites and API endpoints
- Check system availability and response times
- Detect unusual performance changes
- Create and manage technical incidents
- Send email notifications when problems occur
- Display system performance through dashboards
- Analyze error logs and suggest possible solutions
- Keep a history of system problems and their resolution

## Skills demonstrated

- Backend development
- API integration
- Database design
- System monitoring
- Automation
- AI integration
- Problem-solving in production environments

---

[← All projects](../README.md) · Built by Kevin Barber, Software Engineer

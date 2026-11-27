# GeoAsset Intelligence

**GIS infrastructure management platform**

GeoAsset Intelligence helps companies manage infrastructure assets such as roads, bridges, buildings, pipelines and electrical equipment using interactive maps. It combines geographic information with asset records, inspection reports and maintenance information.

## The problem

Asset locations, inspection reports and maintenance records usually live in separate places, so it is hard to see which assets need attention first.

## How it works

1. A company uploads geographic data and adds its infrastructure assets to a map.
2. Selecting an asset shows its location, condition, inspection history and maintenance records.
3. Users search and filter assets by location or condition, with information shown on map layers.
4. AI summarizes inspection documents and helps identify maintenance priorities.
5. Managers generate maintenance reports.

```mermaid
flowchart LR
  A[Geographic data] --> C[(Asset database)]
  B[Asset records] --> C
  D[Inspection reports] --> E[AI summaries]
  E --> C
  C --> F[Interactive map layers]
  C --> G[Maintenance priorities and reports]
```

## Features

- Display infrastructure assets on interactive maps
- Import geographic data
- Store asset information and locations
- Manage inspection reports
- Track maintenance history
- Search and filter assets by location or condition
- Display asset information on map layers
- Generate maintenance reports
- Use AI to summarize inspection documents
- Identify assets that may require maintenance

## Skills demonstrated

- Full-stack development
- Geospatial databases
- Map integration
- Data visualization
- API development
- AI integration

---

[← All projects](../README.md) · Built by Kevin Barber, Software Engineer

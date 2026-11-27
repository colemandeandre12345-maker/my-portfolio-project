# StockPilot

**Inventory and supply management system**

StockPilot helps businesses track products, warehouse stock, suppliers and purchase orders. It is designed for companies that manage many products across multiple storage locations.

## The problem

With many products spread across several warehouses, it is hard to keep stock counts accurate and to reorder before items run out.

## How it works

1. Employees add products and record how many items are available in each warehouse.
2. When products are sold, received or transferred between warehouses, inventory updates automatically.
3. Managers see which products are running low.
4. Purchase orders are created for suppliers directly from low-stock alerts.
5. Every product movement is recorded for reporting and audit.

```mermaid
flowchart LR
  A[Sales] --> D[(Inventory)]
  B[Receiving] --> D
  C[Warehouse transfers] --> D
  D --> E[Low-stock alerts]
  E --> F[Purchase orders to suppliers]
  F --> B
  D --> G[Movement history and reports]
```

## Features

- Add, edit and organize products
- Track stock quantities
- Manage multiple warehouses
- Record incoming and outgoing inventory
- Create purchase orders
- Manage supplier information
- Generate low-stock alerts
- Track product movement history
- Create inventory reports
- Control employee access

## Skills demonstrated

- Database architecture
- Business logic
- API development
- Reporting
- Transaction management

---

[← All projects](../README.md) · Built by Kevin Barber, Software Engineer

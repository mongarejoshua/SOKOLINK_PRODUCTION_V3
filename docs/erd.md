# Preliminary entity relationship diagram

The following diagram is a preliminary design only. Entity boundaries, cardinality, and fields require backend and product refinement before migrations are written.

```mermaid
erDiagram
    AUTH_USER ||--o| USER_PROFILE : has
    AUTH_USER ||--o| VENDOR : operates
    AUTH_USER ||--o| RIDER : operates
    VENDOR ||--o{ PRODUCT : lists
    PRODUCT ||--o| INVENTORY_ITEM : tracks
    USER_PROFILE ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : selected
    VENDOR ||--o{ ORDER : fulfils
    ORDER ||--o{ PAYMENT : has
    ORDER ||--o| DELIVERY : requires
    RIDER ||--o{ DELIVERY : assigned
    ORDER ||--o{ FINANCIAL_LEDGER_ENTRY : records
    USER_PROFILE ||--o{ REVIEW : writes
    ORDER ||--o| REVIEW : may_qualify
    USER_PROFILE ||--o{ NOTIFICATION : receives
    AUTH_USER ||--o{ AUDIT_EVENT : performs

    AUTH_USER {
        uuid id PK
    }
    USER_PROFILE {
        uuid id PK
        uuid auth_user_id FK
    }
    VENDOR {
        uuid id PK
        uuid auth_user_id FK
    }
    RIDER {
        uuid id PK
        uuid auth_user_id FK
    }
    PRODUCT {
        uuid id PK
        uuid vendor_id FK
    }
    INVENTORY_ITEM {
        uuid id PK
        uuid product_id FK
    }
    ORDER {
        uuid id PK
        uuid customer_id FK
        uuid vendor_id FK
    }
    ORDER_ITEM {
        uuid id PK
        uuid order_id FK
        uuid product_id FK
    }
    PAYMENT {
        uuid id PK
        uuid order_id FK
    }
    DELIVERY {
        uuid id PK
        uuid order_id FK
        uuid rider_id FK
    }
    FINANCIAL_LEDGER_ENTRY {
        uuid id PK
        uuid order_id FK
    }
    REVIEW {
        uuid id PK
        uuid customer_id FK
        uuid order_id FK
    }
    NOTIFICATION {
        uuid id PK
        uuid recipient_id FK
    }
    AUDIT_EVENT {
        uuid id PK
        uuid actor_auth_user_id FK
    }
```

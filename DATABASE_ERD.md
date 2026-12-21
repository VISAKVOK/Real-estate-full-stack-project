# EstateValue database ERD

```mermaid
erDiagram
  USERS ||--o{ PROPERTIES : owns
  USERS ||--o{ ESTIMATIONS : creates
  USERS ||--o{ FAVORITES : saves
  PROPERTY_TYPES ||--o{ PROPERTIES : classifies
  PROPERTY_TYPES ||--o{ ESTIMATIONS : values
  PROVINCES ||--o{ DISTRICTS : contains
  DISTRICTS ||--o{ COMMUNES : contains
  COMMUNES ||--o{ VILLAGES : contains
  PROVINCES ||--o{ PROPERTIES : locates
  PROPERTIES ||--o{ PROPERTY_IMAGES : displays
  PROPERTIES ||--o{ FAVORITES : saved_as
  PROPERTIES }o--o{ AMENITIES : includes
  PROPERTIES ||--o{ INQUIRIES : receives
  PROPERTIES ||--o{ PROPERTY_VIEWS : records
  ESTIMATIONS ||--o{ ESTIMATION_COMPARABLES : uses
  PROPERTIES ||--o{ ESTIMATION_COMPARABLES : referenced_by
  PROVINCES ||--o{ LOCATION_PRICES : prices
```

The schema also includes adjustment rules, activity logs, preferences, notifications, sessions, reset tokens, cache/jobs, and Sanctum tokens. Money/areas are decimals; favorites and slugs are unique; ownership/filter fields are indexed; properties use soft deletes.


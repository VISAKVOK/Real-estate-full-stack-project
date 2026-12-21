# EstateValue REST API

Base URL: `http://localhost:8000/api/v1`. Responses use `{ success, message, data }`; paginated responses also include `meta`. Validation errors use HTTP 422. Protected routes require a Sanctum session cookie and CSRF header.

## Public endpoints

| Method | Path | Purpose |
|---|---|---|
| POST | `/auth/register` | Create account and session |
| POST | `/auth/login` | Start session |
| POST | `/auth/forgot-password` | Request reset link |
| GET | `/home` | Statistics, featured listings, locations |
| GET | `/properties` | Filtered, sorted, paginated listings |
| GET | `/properties/{id}` | Listing details |
| GET | `/properties/{id}/similar` | Similar listings |
| GET | `/property-types` | Property types |
| GET | `/amenities` | Amenities |
| GET | `/provinces` | Provinces |
| GET | `/provinces/{id}/districts` | Districts |
| GET | `/districts/{id}/communes` | Communes |
| GET | `/communes/{id}/villages` | Villages |
| POST | `/estimations` | Calculate and persist estimate |
| GET | `/estimations/{id}` | Authorized result |
| POST | `/properties/{id}/inquiries` | Send inquiry |

Property parameters: `search`, `property_type`, `province_id`, `district_id`, `listing_purpose`, `min_price`, `max_price`, `bedrooms`, `bathrooms`, `max_area`, `sort`, `page`, and `per_page`.

Authenticated routes cover logout/current user, profile/avatar/password, owned property CRUD, favorites, estimation history/statistics/delete, dashboard, and inquiries. Administrator routes cover dashboard, users, listings, approval, rejection, and featured status.

Guest estimation creation returns a random `guest_token`; send it as `X-Guest-Token` when reading that result. Authenticated reports are owner/admin only.


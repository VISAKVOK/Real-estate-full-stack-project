# Property estimation logic

`backend/app/Services/PropertyEstimationService.php` is the valuation entry point.

1. Choose land area for land and usable building area for improved/unit property.
2. Select published listings with the same purpose, type, location, and a size from 60–140% of the subject.
3. With three or more comparables, use the median listing price per square metre. Sale and rent data are never mixed.
4. Otherwise use the configured location/type/purpose base rate.
5. Apply explicit type, condition, age, road-access, and capped amenity factors.
6. Produce low, central, and high values; more evidence narrows the range.
7. Save immutable input, calculation, factor, method, disclaimer, and comparable snapshots.

Seeded rates and listings are demonstration data. Listing prices can differ from completed sales. Reports are informational, not professional appraisals or accuracy claims.


# Nigeria Subjects API

Free public API for Nigerian school subjects by level. No key needed.

Live: https://nigeria-subjects-api.vercel.app

## What it is

This API returns the subjects offered at each level of Nigerian basic and senior secondary education: Primary 1 to 6, JSS 1 to 3 and SSS 1 to 3.

## Curriculum note

The data comes from the pre-2025 NERDC curriculum. NERDC released a revised curriculum in September 2025, so this data does not reflect the current curriculum. Each response carries a `curriculum` field and a `source` field so you can see exactly which curriculum you are reading.

Source: https://www.nerdc.gov.ng/content_manager/pdf_files/nerdc_publications.pdf

Each list is the full catalogue of subjects available at that level. It is not a per-year offering, so no student takes every subject in a list.

## Endpoints

### List all levels

```
GET /api/subjects
```

Response:

```json
{
  "levels": [
    { "level": "primary_1", "count": 16, "url": "https://nigeria-subjects-api.vercel.app/api/subjects/primary_1" }
  ],
  "totalLevels": 12,
  "curriculum": "Pre-2025 NERDC curriculum",
  "source": "https://www.nerdc.gov.ng/content_manager/pdf_files/nerdc_publications.pdf"
}
```

### List subjects for one level

```
GET /api/subjects/sss_1
```

Response:

```json
{
  "level": "sss_1",
  "count": 74,
  "total": 74,
  "subjects": ["Agricultural Science", "Air Conditioning Refrigerator", "..."],
  "curriculum": "Pre-2025 NERDC curriculum",
  "source": "https://www.nerdc.gov.ng/content_manager/pdf_files/nerdc_publications.pdf"
}
```

`count` is the number of subjects returned. `total` is the number of subjects at the level before filtering.

### Filter subjects

```
GET /api/subjects/sss_1?contains=math
```

Response:

```json
{
  "level": "sss_1",
  "count": 2,
  "total": 74,
  "subjects": ["Further Mathematics", "General Mathematics"],
  "curriculum": "Pre-2025 NERDC curriculum",
  "source": "https://www.nerdc.gov.ng/content_manager/pdf_files/nerdc_publications.pdf"
}
```

The `contains` filter is case-insensitive. Level names are also case-insensitive. Hyphens work as well as underscores, so `SSS_1` and `sss-1` both work.

### Errors

Unknown level:

```json
{ "error": "Level not found" }
```

Status 404. Too many requests returns status 429 with a `Retry-After` header.

## Levels

| Level | Subjects |
| --- | --- |
| primary_1 | 16 |
| primary_2 | 16 |
| primary_3 | 16 |
| primary_4 | 20 |
| primary_5 | 20 |
| primary_6 | 20 |
| jss_1 | 21 |
| jss_2 | 21 |
| jss_3 | 21 |
| sss_1 | 74 |
| sss_2 | 74 |
| sss_3 | 74 |

## Use it from a browser

CORS is enabled for all origins, so you can call the API straight from a browser app:

```js
const res = await fetch("https://nigeria-subjects-api.vercel.app/api/subjects/sss_1");
const data = await res.json();
console.log(data.subjects);
```

## Use the data without the API

The subject lists also live as plain JSON at `src/app/data/subjects.json`, so you can use them in any project without running Next.js.

## OpenAPI spec

The full spec is at `public/openapi.json` and live at https://nigeria-subjects-api.vercel.app/openapi.json

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Tests

```bash
npm test
```

Tests check the data: every level exists, counts match, no duplicates, no known typos and consistent naming. They also check the route source for CORS, the `[level]` param and the discovery endpoint.

## Rate limit

The API allows 120 requests per minute per IP. If you need more, open an issue.

## Contributing

See CONTRIBUTING.md. Small fixes are welcome, especially corrections to subject names with a NERDC source.

## Open questions

These items need a source check before anyone changes the data:

- "General Metal Work", "Electronics", "Stenography", "Leather Goods Manufacturing and Repair" and "Welding & Fabrication Engineering Craft Practice" appear in NERDC lists but are missing or shortened here. Add them only with a verified NERDC source.
- "Auto Mechanics" and "Auto Mechanical Works" are both in the SSS list. They may be two real entries, so check the NERDC source before removing either one.
- A dataset for the revised 2025 curriculum would be a new versioned endpoint, not a silent replacement of this data.

## License

MIT. See LICENSE.

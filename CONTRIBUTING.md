# Contributing

Thanks for helping improve this API. Small focused pull requests are best.

## How to contribute

1. Fork the repo and create a branch from `main`.
2. Make one change per pull request.
3. Run `npm test` and `npm run build` before you push.
4. Describe the change and its source in the pull request.

## Data changes

Subject names come from NERDC. If you fix a subject name or add a missing one, link the NERDC source in your pull request. Do not add subjects from memory or from other websites without a NERDC source.

## Naming rules

- Subject names use Title Case.
- The word "and" stays lowercase, for example "Carpentry and Joinery".
- No duplicate names inside one level.
- No trailing spaces.

## Code changes

- Keep the API response shape backwards compatible. Add new fields, do not rename or remove existing ones.
- Keep CORS enabled. A public API that browsers cannot call is broken.
- Add or update tests for any change to the data or the routes.

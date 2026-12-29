# Form validation and formatting

F04 separates validation schemas and formatting utilities from presentational components.

## React Hook Form and Zod

Use `useValidatedForm` from `frontend/src/validation/useValidatedForm.ts` to create a typed form:

1. Define a Zod object schema in `frontend/src/validation/schemas.ts` or a feature-specific validation module.
2. Initialize default values with `useValidatedForm`.
3. Register fields with the returned `register` function.
4. Pass field-level error messages to reusable fields.
5. Use `handleSubmit` for pending and validated submission handling.

The hook's submission helper accepts a valid callback and prevents duplicate submissions through caller-controlled pending state. Reset and server-validation-error mapping remain caller responsibilities until real forms and backend contracts exist.

## Shared schemas

The shared schemas cover names, email addresses, password strength, password confirmation, Kenyan mobile phones, positive amounts, non-negative quantities, ISO dates, URLs, text lengths, and files.

Passwords require at least eight characters and include lowercase, uppercase, and numeric characters. These rules document current UI constraints; they must be aligned with the actual authentication provider before authentication is implemented.

Kenyan mobile inputs accept `07XXXXXXXX`, `01XXXXXXXX`, `+2547XXXXXXXX`, `+2541XXXXXXXX`, and selected normalized spacing or hyphen forms. Valid values normalize to E.164:

- `0712345678` -> `+254712345678`
- `0112345678` -> `+254112345678`

Format validation does not prove that a number exists or belongs to a user.

## File validation

`validateFile` checks MIME type patterns and maximum size. The React file component also supports multiple files, preview URLs, removal, drag-and-drop, and accessible file-picker alternatives. Client checks are convenience only. Trusted server-side validation must verify file ownership, content, size, dimensions, malware, and storage authorization before accepting uploaded files.

## Formatting utilities

Shared utilities cover:

- Kenyan Shilling display formatting with `en-KE` and `KES` defaults.
- Kenyan phone normalization.
- Nairobi/Africa date and time formatting.
- Relative time formatting.
- File-size formatting.
- Number and percentage formatting.

Invalid and non-finite values return `null` or an error result rather than a misleading successful value. Currency and financial formatting are display-only: calculations that become authoritative financial records must use a server-side decimal/ledger design and must not rely on browser floating-point arithmetic.

## Future localization

Locale and text resources are prepared for later English and Kiswahili localization. Validation currently presents English UI messages; localized message catalogs must be added with real internationalization integration.

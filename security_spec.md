# Security Specification — Wedding Guestbook (`guestbookMessages`)

## Data Invariants
1. A guestbook message must contain `authorName` (string, 2..80 chars), `message` (string, 3..500 chars), and `createdAt` (server `request.time`).
2. `relationship` is optional; when present, it must be a string with length `<= 60`.
3. No shadow/extra fields are allowed beyond `['authorName', 'relationship', 'message', 'createdAt']`.
4. No PII (emails, phone numbers, home addresses) is stored in `guestbookMessages`.
5. Document IDs must match `^[a-zA-Z0-9_-]+$` and be at most 128 characters.
6. Messages are immutable once posted (`update` and `delete` are denied for all clients).
7. Every other collection/document in the database is denied by default (`match /{document=**}`).

## Adversarial Payloads Tested ("Dirty Dozen")
1. Missing `authorName` -> DENIED (`keys().hasAll`)
2. Missing `message` -> DENIED (`keys().hasAll`)
3. Missing `createdAt` -> DENIED (`keys().hasAll`)
4. Shadow field `isApproved: true` -> DENIED (`keys().hasOnly`)
5. Oversized `authorName` (> 80 chars) -> DENIED (`size() <= 80`)
6. Empty / 1-char `authorName` -> DENIED (`size() >= 2`)
7. Oversized `message` (> 500 chars) -> DENIED (`size() <= 500`)
8. Empty / 2-char `message` -> DENIED (`size() >= 3`)
9. Non-string `relationship` (e.g., boolean/number) or > 60 chars -> DENIED
10. Spoofed client timestamp (`createdAt` != `request.time`) -> DENIED
11. Document ID poisoning (invalid characters or > 128 chars) -> DENIED (`isValidId`)
12. Unauthorized `update` or `delete` of an existing guest message -> DENIED (`if false`)

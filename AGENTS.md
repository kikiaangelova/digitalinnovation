
## Security rules (2026-12-05)
- Export cells built from learner-entered text go through `src/lib/csv-safe.ts` (`csvCell`/`tsvCell`) — spreadsheets execute cells starting with `= + - @`.
- Scores, grading feedback and submitted/completed state are written only by backend functions or admins; database triggers discard client-supplied values, so client code must not rely on writing them.
- Students join classrooms only through `join_classroom_with_code`; there is no direct insert path.

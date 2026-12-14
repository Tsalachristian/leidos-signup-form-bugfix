# Signup Form Bugfix – React, Jest & React Testing Library

Completed as part of the **Leidos Australia Graduate Software Engineering Virtual Experience** (Prosple, Dec 2026).

## The bug
The signup form has a single "Name" field. The code took the **second word** as the last name,
so "John Paul Smith" was saved as "John Paul" instead of "John Smith".

## The fix
- New helper `src/main/helpers/name.js` → `parseFullName()`:
  first word = first name, **last word = last name**, words in between = middle names,
  extra spaces ignored.
- `SignupForm.js` now uses this helper instead of `split(" ")[1]`.

## Tests
- Wrote a failing regression test first, then fixed the code.
- New unit tests (`src/test/helpers/name.test.js`): middle names, several middle names,
  extra spaces, compound surnames (O'Brien-Smith), single word, empty input.
- Result: **21 tests passing**, no lint errors.

## Run it
See [SETUP.md](SETUP.md). Quick start:
    npm install
    npm test -- --watchAll=false
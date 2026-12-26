# App backend additions (not live until deployed)
The Apps Script project "Rihai App Backend" is standalone; its data sheet is the SHEET_ID script property.
1. Back up the data spreadsheet and note the current web app version number (rollback).
2. Test in a copy of the project with its own empty spreadsheet (run setup() there).
3. Add `extra.gs`, `more.gs`, `visits.gs`.
4. In the existing code rename `function doPost` to `function rfLegacyPost_` (once only). visits.gs has the new doPost.
5. Run `rfSetupVisits` once from the editor (creates sheet RFVisitV1 and a 5-minute cleanup trigger).
6. Test the test deployment, then add a new version to the existing deployment (URL stays the same).

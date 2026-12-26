# Team features backend (not deployed)
1. Back up the Google Sheet.
2. Add `extra.gs` and `more.gs` to the Apps Script project "Rihai App Backend".
3. In `doPost`, after the existing sign-in check has identified the member, add:
   `if (/^x[A-Z]/.test(body.action)) return <existing JSON reply helper>(xHandle(body, me, xDb()));`
4. Deploy a test deployment first and check, then the live one.
Until then the app hides these screens by itself.

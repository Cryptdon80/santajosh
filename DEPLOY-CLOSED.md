Santa Josh entries closed early by DoN, 25 Dec 2026 about 14:42 WAT (was 22:55 WAT).

What changed
- Public page: Entries closed everywhere, countdown 00:00:00 Closed, wish form hidden and disabled, idea chips removed, no FormSubmit backup send.
- POST /api/entries always returns 410 Entries are closed, even direct API calls.
- Admin unchanged: existing Redis entries, login, winner picking, export stay working. Do not clear Redis or env vars.

Deploy (browser, Vercel cryptdon80)
1. Deploy santajosh-closed.zip to production project santajosh, domain santajosh.vercel.app. Keep existing KV/Upstash and admin env vars.
2. Verify live mobile: pill Entries closed, countdown Closed 00, Entries are now closed text, scroll down Entries closed card, no visible wish form or bank fields.
3. Verify direct POST https://santajosh.vercel.app/api/entries returns 410.
4. Verify https://santajosh.vercel.app/admin still loads login and entries count unchanged after login.
5. Email stillj046@gmail.com live link and closed confirmation.

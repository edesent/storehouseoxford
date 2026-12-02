/**
 * Website chat (Pastor Eli's church chat backend). A form submission starts a
 * Slack thread in the church's own workspace; the pastor answers inside that
 * thread and the visitor sees it on the page, where they can keep talking.
 *
 * The key is public by design (the chat bubble ships it in the page too).
 * Chat site 045a6676-71c5-4704-a222-193cebe670d8, created 2026-12-02.
 */
export const chat = {
  api: "https://slackwebsitechat.vercel.app",
  key: "wbc_0726aa4a601fb80cb5488085bc14ac4482fa4828cb7ed1e0",
};

/**
 * Website chat (Pastor Eli's church chat backend). A form submission starts a
 * Slack thread in the church's own workspace; the pastor answers inside that
 * thread and the visitor sees it on the page, where they can keep talking.
 *
 * Keys are public by design (the chat bubble ships its key in the page too).
 * Two chat sites in their Slack workspace (2026-12-02):
 *  - forms  9b79f0bd-46cc-4b72-b88d-ca67c37a4ec1 → #website-requests
 *  - bubble 045a6676-71c5-4704-a222-193cebe670d8 → #website-livechats
 *    (for the live chat bubble, if it goes on the site)
 */
export const chat = {
  api: "https://slackwebsitechat.vercel.app",
  key: "wbc_6c8a0cbaa22a0b6a2c254adb1bd900a3e44f987ff9be39d0",
  bubbleKey: "wbc_0726aa4a601fb80cb5488085bc14ac4482fa4828cb7ed1e0",
};

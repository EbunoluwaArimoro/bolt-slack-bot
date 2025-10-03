// bot.js
require('dotenv').config();
const { App } = require('@slack/bolt');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  // Using the built-in HTTP receiver. Slack will hit /slack/events
});

/**
 * Slash command: /hello
 * - Add this command in your app settings (Slash Commands) with the same Request URL
 */
app.command('/hello', async ({ command, ack, respond, logger }) => {
  try {
    await ack(); // acknowledge right away (must respond within 3s)
    await respond(`Hey <@${command.user_id}> 👋`);
  } catch (err) {
    logger.error(err);
  }
});

/**
 * Log all channel messages the bot can see.
 * Requires: channels:history
 * Note: ignore bot messages and message subtypes to avoid noise/loops.
 */
app.event('message', async ({ event, logger }) => {
  try {
    // Ignore bot messages and edits/joins/etc.
    if (event.subtype || event.bot_id) return;
    logger.info({
      type: 'message',
      channel: event.channel,
      user: event.user,
      text: event.text,
      ts: event.ts,
    });
  } catch (err) {
    logger.error(err);
  }
});

(async () => {
  const port = process.env.PORT || 3000;
  await app.start(port);
  console.log(`⚡️ Bolt app is running on port ${port}`);
})();

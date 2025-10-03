# Slack Bot

A simple Slack bot built with [@slack/bolt](https://github.com/slackapi/bolt) that responds to the `/hello` slash command and logs channel messages.

## Features

- Responds to `/hello` slash command with a greeting.
- Logs all channel messages (excluding bot messages and message subtypes).

## Prerequisites

- Node.js (v14 or higher recommended)
- A Slack workspace and a Slack app with the following permissions:
  - `commands`
  - `chat:write`
  - `channels:history`

## Setup

1. **Clone the repository:**

   ```sh
   git clone <your-repo-url>
   cd slack-bot
   ```

2. **Install dependencies:**

   ```sh
   npm install
   ```

3. **Configure environment variables:**

   Create a `.env` file in the root directory with the following content:

   ```
   SLACK_BOT_TOKEN=your-slack-bot-token
   SLACK_SIGNING_SECRET=your-slack-signing-secret
   PORT=3000
   ```

4. **Set up the `/hello` slash command in your Slack app:**

   - Go to your app settings on [Slack API](https://api.slack.com/apps).
   - Navigate to **Slash Commands** and add `/hello` with the request URL:  
     `https://your-server.com/slack/events` (or your local tunnel URL).

## Running the Bot

- **Start the bot:**

  ```sh
  npm start
  ```

- **Development mode (with auto-reload):**

  ```sh
  npm run dev
  ```

## Usage

- Type `/hello` in any channel where the bot is invited.  
  The bot will reply with a greeting mentioning your username.
- All channel messages (excluding bot messages and subtypes) will be logged to the console.

## License

MIT
# bolt-slack-bot
# bolt-slack-bot

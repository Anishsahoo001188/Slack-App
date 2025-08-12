# Slack OAuth Setup Guide

This guide will help you fix the `net::ERR_ABORTED` errors related to Slack OAuth authentication.

## Problem
The application is currently using placeholder values for Slack credentials:
- `SLACK_CLIENT_ID=your_actual_slack_client_id_here`
- `SLACK_CLIENT_SECRET=your_actual_slack_client_secret_here`

This causes OAuth requests to fail with `net::ERR_ABORTED` errors.

## Solution

### Step 1: Create a Slack App
1. Go to [https://api.slack.com/apps](https://api.slack.com/apps)
2. Click "Create New App"
3. Choose "From scratch"
4. Enter an app name (e.g., "Slack Connect")
5. Select your workspace
6. Click "Create App"

### Step 2: Configure OAuth & Permissions
1. In your app's dashboard, go to "OAuth & Permissions" in the left sidebar
2. Under "Redirect URLs", add: `http://localhost:5000/api/auth/slack/callback`
3. Under "Scopes" → "Bot Token Scopes", add these permissions:
   - `channels:read`
   - `channels:write`
   - `chat:write`
   - `groups:read`
   - `groups:write`

### Step 3: Get Your Credentials
1. Go to "Basic Information" in the left sidebar
2. Under "App Credentials", you'll find:
   - **Client ID**: Copy this value
   - **Client Secret**: Click "Show" and copy this value

### Step 4: Update Environment Variables
1. Open `backend/.env`
2. Replace the placeholder values:
   ```env
   SLACK_CLIENT_ID=your_actual_client_id_from_step_3
   SLACK_CLIENT_SECRET=your_actual_client_secret_from_step_3
   ```

### Step 5: Generate JWT Secret
1. Run this command to generate a secure JWT secret:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
2. Copy the output and update `JWT_SECRET` in `backend/.env`

### Step 6: Restart the Backend Server
1. Stop the current backend server (Ctrl+C)
2. Restart it with `npm run dev`

## Verification
After completing these steps:
1. Go to `http://localhost:5173/login`
2. Click "Connect with Slack"
3. You should be redirected to Slack's OAuth page instead of getting an error

## Troubleshooting
- Make sure your Slack app has the correct redirect URI
- Verify that all environment variables are set correctly
- Check that the backend server restarted after updating the .env file
- Ensure your Slack app is installed in the workspace you're trying to connect to
# Slack Connect

A web application for scheduling and sending messages to Slack channels. This application allows users to connect their Slack workspace, send immediate messages, and schedule messages for future delivery.

## Features

- Connect to Slack workspace via OAuth
- Send immediate messages to any channel
- Schedule messages for future delivery
- View and manage scheduled messages
- Cancel scheduled messages before they're sent

## Project Structure

The project is divided into two main parts:

### Backend

- Node.js with Express
- TypeScript
- MongoDB for data storage
- JWT for authentication
- Slack API integration
- Cron jobs for scheduling messages

### Frontend

- React with TypeScript
- React Router for navigation
- Axios for API requests
- Tailwind CSS for styling
- React DatePicker for scheduling
- React Toastify for notifications

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB
- Slack App credentials (Client ID and Client Secret)

### Installation

1. Clone the repository

2. Install backend dependencies:
   ```
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```
   cd frontend
   npm install
   ```

4. Create a `.env` file in the backend directory with the following variables:
   ```
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/slack-connect
   SLACK_CLIENT_ID=your_slack_client_id
   SLACK_CLIENT_SECRET=your_slack_client_secret
   SLACK_REDIRECT_URI=http://localhost:5000/api/auth/slack/callback
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRES_IN=7d
   ```

5. Create a `.env` file in the frontend directory:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

### Running the Application

1. Start the backend server:
   ```
   cd backend
   npm run dev
   ```

2. Start the frontend development server:
   ```
   cd frontend
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## Usage

1. Click on "Connect to Slack" to authorize the application with your Slack workspace
2. After authorization, you'll be redirected to the dashboard
3. Navigate to the Messages page to send immediate messages or schedule messages for later
4. View and manage your scheduled messages in the Scheduled Messages tab

## License

MIT
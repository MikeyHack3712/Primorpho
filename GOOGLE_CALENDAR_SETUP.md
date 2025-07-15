# Google Calendar Integration Setup

This guide explains how to connect your consultation booking system to automatically create events in your Google Calendar (info@primorpho.com).

## Overview

When enabled, the system will:
- ✅ Automatically create calendar events for consultation bookings
- ✅ Add events to the info@primorpho.com Google Calendar
- ✅ Set appropriate reminders (24 hours and 1 hour before)
- ✅ Include consultation details and booking information
- ✅ Send calendar invitations if client email is provided

## Setup Instructions

### Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Name it something like "Primorpho Calendar Integration"

### Step 2: Enable Google Calendar API

1. In your Google Cloud project, go to "APIs & Services" > "Library"
2. Search for "Google Calendar API"
3. Click on it and press "Enable"

### Step 3: Create a Service Account

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "Service Account"
3. Fill in details:
   - **Service Account Name**: `primorpho-calendar`
   - **Service Account ID**: `primorpho-calendar`
   - **Description**: `Calendar integration for Primorpho consultation bookings`
4. Click "Create and Continue"
5. Skip role assignment (click "Continue")
6. Click "Done"

### Step 4: Generate Service Account Key

1. Click on your newly created service account
2. Go to the "Keys" tab
3. Click "Add Key" > "Create New Key"
4. Select "JSON" format
5. Click "Create" - this will download a JSON file

### Step 5: Extract Credentials from JSON File

Open the downloaded JSON file and find these values:
- `client_email` - This is your GOOGLE_CALENDAR_CLIENT_EMAIL
- `private_key` - This is your GOOGLE_CALENDAR_PRIVATE_KEY

### Step 6: Share Calendar with Service Account

1. Open Google Calendar with your info@primorpho.com account
2. Find your calendar in the left sidebar
3. Click the three dots next to it > "Settings and sharing"
4. Scroll down to "Share with specific people"
5. Click "Add people"
6. Enter the `client_email` from your JSON file (looks like: `primorpho-calendar@your-project.iam.gserviceaccount.com`)
7. Set permission to "Make changes to events"
8. Click "Send"

### Step 7: Add Environment Variables

Add these to your Replit Secrets or .env file:

```env
GOOGLE_CALENDAR_CLIENT_EMAIL=primorpho-calendar@your-project.iam.gserviceaccount.com
GOOGLE_CALENDAR_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----
Your actual private key content here
-----END PRIVATE KEY-----"
```

**Important Notes:**
- The private key must include the full content with BEGIN/END markers
- Replace `\n` with actual line breaks
- Keep the quotes around the entire private key

### Step 8: Test the Integration

1. Restart your application
2. Go to the consultation booking page
3. Select a consultation type and time slot
4. Submit a booking
5. Check your Google Calendar - you should see the event appear!

## Troubleshooting

### Calendar Events Not Appearing?

1. **Check Console Logs**: Look for calendar-related error messages
2. **Verify Credentials**: Ensure the environment variables are set correctly
3. **Check Calendar Sharing**: Make sure the service account has access to your calendar
4. **API Enabled**: Confirm Google Calendar API is enabled in your project

### Common Error Messages

- `"Calendar service not initialized"` → Missing environment variables
- `"Authentication failed"` → Incorrect credentials or malformed private key
- `"Forbidden"` → Calendar not shared with service account
- `"API not enabled"` → Google Calendar API not enabled in project

### Testing Calendar Access

The system will show in email notifications whether calendar integration succeeded:
- ✅ "Added to info@primorpho.com calendar" = Success
- ⚠️ Error message = Check setup steps above

## Benefits of Integration

With Google Calendar integration enabled:

1. **Automatic Scheduling**: No manual calendar entry needed
2. **Professional Appearance**: Clients see proper calendar invitations
3. **Reminder System**: Automatic email reminders before consultations
4. **Conflict Prevention**: Calendar blocks prevent double-booking
5. **Mobile Sync**: Events appear on all devices connected to the calendar

## Fallback Behavior

If calendar integration isn't set up, the system will:
- Still process consultation bookings normally
- Send email notifications with booking details
- Include manual calendar reminder in emails
- Continue to work without any errors

The consultation booking system is fully functional with or without calendar integration!
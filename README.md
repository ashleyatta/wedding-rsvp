# Wedding RSVP Website

A beautiful, mobile-first wedding RSVP website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Password-protected access** with two invitation tracks (Dinner Only / Wedding & Dinner)
- **Dynamic content** based on invitation type
- **Responsive RSVP form** with validation
- **Google Sheets integration** for collecting responses
- **Calendar integration** to add events to device calendar
- **Step indicator** to guide users through the process
- **Protected routes** with session-based navigation

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Google Apps Script (for Google Sheets integration)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Google account (for Google Sheets integration)

### Installation

1. **Install dependencies:**

```bash
npm install
# or
yarn install
```

2. **Set up environment variables:**

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in the environment variables (see Google Sheets Setup section below).

3. **Run the development server:**

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Google Sheets Integration Setup

This project uses Google Apps Script to send RSVP data to Google Sheets. Follow these steps:

### Step 1: Create a Google Sheet

1. Create a new Google Sheet at [sheets.google.com](https://sheets.google.com)
2. Name it something like "Wedding RSVPs"
3. Add the following headers in Row 1:
   - `Timestamp`
   - `Track`
   - `Name`
   - `Wedding Attendance`
   - `Dinner Attendance`
   - `Dinner Pax`
   - `Notes`

### Step 2: Create Google Apps Script

1. In your Google Sheet, go to **Extensions** → **Apps Script**
2. Delete the default `myFunction` code
3. Copy and paste the following script:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    // Verify token (security check)
    const expectedToken = 'YOUR_SECRET_TOKEN_HERE'; // Replace with your actual token
    if (data.token !== expectedToken) {
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        error: 'Unauthorized'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Prepare row data
    const rowData = [
      data.timestamp,
      data.track,
      data.name,
      data.weddingAttendance,
      data.dinnerAttendance,
      data.dinnerPax || '',
      data.notes || ''
    ];
    
    // Append row to sheet
    sheet.appendRow(rowData);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: 'RSVP recorded successfully'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log('Error: ' + error.toString());
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. **Replace `YOUR_SECRET_TOKEN_HERE`** with a strong random token (generate one with `openssl rand -hex 32` or use a password generator)

5. **Save the script** (Ctrl+S or Cmd+S) and give it a name like "RSVP Handler"

### Step 3: Deploy as Web App

1. Click **Deploy** → **New deployment**
2. Click the gear icon ⚙️ next to "Select type" and choose **Web app**
3. Configure:
   - **Description**: "Wedding RSVP Handler"
   - **Execute as**: "Me"
   - **Who has access**: "Anyone" (the script will verify tokens)
4. Click **Deploy**
5. **Copy the Web App URL** (it will look like: `https://script.google.com/macros/s/XXXXX/exec`)

### Step 4: Update Environment Variables

1. Open `.env.local` in your project
2. Set `GOOGLE_APPS_SCRIPT_URL` to the Web App URL you just copied
3. Set `RSVP_API_TOKEN` to the same token you used in the Apps Script (the one that replaced `YOUR_SECRET_TOKEN_HERE`)

### Step 5: Test the Integration

1. Run your Next.js app locally
2. Go through the RSVP flow
3. Check your Google Sheet - you should see a new row with the RSVP data

## Customization

### Changing Passwords

Edit `lib/config.ts`:

```typescript
export const PASSWORDS = {
  DINNER_ONLY: "dinner",  // Change this
  WEDDING_AND_DINNER: "wedding",  // Change this
} as const;
```

### Updating Event Details

Edit `lib/config.ts` in the `EVENT_DETAILS` object:

```typescript
export const EVENT_DETAILS: EventDetailsConfig = {
  wedding: {
    title: "Holy Matrimony",
    date: "Saturday 8 Aug 2026",
    // ... edit these fields
  },
  dinner: {
    title: "Dinner Reception",
    // ... edit these fields
  },
};
```

### Styling

The app uses Tailwind CSS. You can customize colors and styling in:
- `tailwind.config.ts` - for theme configuration
- `app/globals.css` - for global styles
- Individual component files - for component-specific styles

The primary color used throughout is `#8B7355` (a warm brown/tan). You can change this in the component files or extend the Tailwind config.

## Project Structure

```
├── app/
│   ├── api/
│   │   └── rsvp/
│   │       └── route.ts          # API route for RSVP submission
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Landing page (password entry)
│   ├── info/
│   │   └── page.tsx              # Event information page
│   ├── rsvp/
│   │   └── page.tsx              # RSVP form page
│   └── thanks/
│       └── page.tsx              # Confirmation page
├── components/
│   ├── ChangePasswordLink.tsx    # Link to change password
│   ├── Container.tsx             # Layout container component
│   └── StepIndicator.tsx         # Step progress indicator
├── lib/
│   ├── config.ts                 # Configuration (passwords, event details)
│   ├── types.ts                  # TypeScript type definitions
│   └── utils.ts                  # Utility functions
├── .env.example                  # Environment variables template
└── README.md                     # This file
```

## Accessibility Features

- Semantic HTML elements
- ARIA labels and roles where needed
- Keyboard navigation support
- High contrast text
- Focus indicators
- Screen reader friendly labels

## Troubleshooting

### RSVP submissions failing

- Check that `GOOGLE_APPS_SCRIPT_URL` and `RSVP_API_TOKEN` are correctly set in `.env.local`
- Verify the token in `.env.local` matches the token in your Google Apps Script
- Check the browser console and server logs for error messages
- Ensure your Google Apps Script is deployed as a Web App with "Anyone" access

### Google Sheets not receiving data

- Verify the Apps Script is deployed and active
- Check the Apps Script execution log (View → Execution log)
- Ensure the sheet headers match exactly what the script expects
- Make sure the token verification is working correctly

### Session storage issues

- The app uses `sessionStorage`, which persists only for the browser tab session
- If you close the tab, users will need to re-enter the password
- This is intentional for security purposes

## License

This project is created for personal use. Feel free to customize it for your own wedding!

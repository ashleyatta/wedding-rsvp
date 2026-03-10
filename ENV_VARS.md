# Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Google Apps Script Web App URL
# Get this after deploying your Google Apps Script as a Web App
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec

# Shared secret token for Google Apps Script verification
# This prevents unauthorized submissions to your Google Sheet
# Use a strong random string (e.g., generate with: openssl rand -hex 32)
# IMPORTANT: This must match the token in your Google Apps Script
RSVP_API_TOKEN=your_secret_token_here
```

## How to Get the Values

### GOOGLE_APPS_SCRIPT_URL

1. Deploy your Google Apps Script as a Web App (see README.md for detailed instructions)
2. Copy the deployment URL (it will look like: `https://script.google.com/macros/s/XXXXX/exec`)
3. Paste it as the value for `GOOGLE_APPS_SCRIPT_URL`

### RSVP_API_TOKEN

1. Generate a strong random token:
   - On macOS/Linux: `openssl rand -hex 32`
   - Or use an online password generator
2. Use this same token in:
   - `.env.local` file as `RSVP_API_TOKEN`
   - Your Google Apps Script (replace `YOUR_SECRET_TOKEN_HERE` in `google-apps-script.js`)

## Example

```env
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/AKfycbwXyZ123abc456def789/exec
RSVP_API_TOKEN=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6
```

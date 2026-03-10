/**
 * Google Apps Script for Wedding RSVP Website
 * 
 * INSTRUCTIONS:
 * 1. Open your Google Sheet
 * 2. Go to Extensions → Apps Script
 * 3. Delete the default code
 * 4. Paste this entire file
 * 5. Replace 'YOUR_SECRET_TOKEN_HERE' with a strong random token
 *    (generate with: openssl rand -hex 32)
 * 6. Save the script
 * 7. Deploy as Web App (Deploy → New deployment → Web app)
 * 8. Set "Who has access" to "Anyone"
 * 9. Copy the Web App URL and use it as GOOGLE_APPS_SCRIPT_URL in .env.local
 */

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    // Verify token (security check)
    // IMPORTANT: Replace this with a strong random token
    // Use the same token in your .env.local file as RSVP_API_TOKEN
    const expectedToken = 'YOUR_SECRET_TOKEN_HERE';
    
    if (data.token !== expectedToken) {
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        error: 'Unauthorized'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Prepare row data
    // Make sure your Google Sheet has these column headers in Row 1:
    // Timestamp | Track | Name | Wedding Attendance | Dinner Attendance | Dinner Pax | Notes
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

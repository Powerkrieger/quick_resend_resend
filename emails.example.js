// Copy this file to emails.js and fill in your recipients.
// Each object must have: from, to, subject, html, headers
export const emails = [
  {
    "from": "sender@yourdomain.com",
    "to": "recipient@example.com",
    "subject": "Your subject here",
    "headers": {
      "List-Unsubscribe": "<https://yourdomain.com/unsubscribe?email=recipient%40example.com&token=yourtoken>, <mailto:sender@yourdomain.com?subject=unsubscribe>",
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click"
    },
    "html": "<p>Your email body here.</p>"
  }
];

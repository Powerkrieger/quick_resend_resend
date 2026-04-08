# quicksend

One-shot bulk email sender using [Resend](https://resend.com).

## Setup

```bash
npm install
```

Copy `.env.example` to `.env` and add your Resend API key:

```bash
cp .env.example .env
```

```
RESEND_API_KEY=re_your_api_key_here
```

## Usage

1. Copy the example and fill in your recipients:

   ```bash
   cp emails.example.js emails.js
   ```

   Each entry needs:
   - `from` — verified sender address
   - `to` — recipient
   - `subject`
   - `html`
   - `headers` — include `List-Unsubscribe` for bulk mail compliance

2. Run:

```bash
npm run send
```

The script validates the setup, prints a recipient list for review, then sends with a 300ms delay between emails and one automatic retry on failure.

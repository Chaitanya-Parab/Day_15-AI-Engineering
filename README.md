# JobInsight AI

A responsive React and Vite dashboard that sends a job role and description to
an existing n8n webhook, then presents its AI-generated analysis and Google
Docs report link.

## Get started

1. Install the project dependencies:

   ```sh
   npm install
   ```

2. Create a `.env.local` file in the project root and add your n8n **Test
   Webhook URL**:

   ```env
   VITE_N8N_WEBHOOK_URL=https://your-n8n-host/webhook-test/your-webhook-id
   ```

   `.env.example` shows the required variable. Keep `.env.local` private and
   never add Gemini API keys or Google credentials to frontend environment
   variables. Vite exposes `VITE_` variables to the browser.

3. Configure the n8n Webhook node to accept a `POST` request with a JSON body
   containing `jobRole` and `jobDescription`. Configure the workflow response
   to return a JSON object with a non-empty string `analysis` field and, when
   available, a `documentUrl` field.

4. Start the development server:

   ```sh
   npm run dev
   ```

5. In n8n, start listening for a test event, then submit a job description in
   the website. For a production deployment, replace the test webhook URL with
   your production webhook URL and redeploy/restart the frontend.

## Check the project

```sh
npm run build
npm run lint
```

The workflow must allow requests from the website's origin (CORS). If a
submission cannot reach n8n, check that the webhook is listening/active, the
URL is correct, the n8n response mode returns JSON, and the workflow responds
with `analysis` and `documentUrl` fields. The analysis can still be viewed when
the document link is missing; the dashboard will show a notice.

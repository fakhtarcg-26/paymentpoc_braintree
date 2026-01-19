# Braintree Hosted Fields - Vercel Deployment

This project has been configured for deployment on Vercel.

## Deployment

### Deploy to Vercel

1. Install Vercel CLI (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. Deploy to Vercel:
   ```bash
   vercel
   ```

3. For production deployment:
   ```bash
   vercel --prod
   ```

### What's Changed for Vercel

- **vercel.json**: Configuration file for Vercel routing and builds
- **api/**: Serverless functions directory
  - `nonce.js`: Serves braintree-hosted-field-nonce.html
  - `transaction.js`: Serves braintree-hosted-field-transaction.html
  - `embedded.js`: Serves braintree-hosted-field-embedded.html
- **package.json**: Updated with Vercel-compatible scripts
- **.vercelignore**: Excludes unnecessary files from deployment

### Accessing Your Pages

After deployment, your pages will be available at:
- `https://your-app.vercel.app/braintree-hosted-field-nonce.html`
- `https://your-app.vercel.app/braintree-hosted-field-transaction.html`
- `https://your-app.vercel.app/braintree-hosted-field-embedded.html`

### Environment Variables

If you need to configure Braintree credentials or API endpoints, add them as environment variables in your Vercel project settings:

1. Go to your project on Vercel dashboard
2. Navigate to Settings → Environment Variables
3. Add your variables (e.g., `BRAINTREE_MERCHANT_ID`, `BRAINTREE_PUBLIC_KEY`, `BRAINTREE_PRIVATE_KEY`)

### Local Development

To test locally with Vercel:
```bash
vercel dev
```

### Notes

- All localhost references have been removed
- The original `server.js` is kept for reference but not used in Vercel deployment
- Static files in `public/` are served directly
- Serverless functions handle dynamic routing

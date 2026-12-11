# Upstash Redis Setup Guide

This project uses Upstash Redis for distributed rate limiting in serverless environments.

## Getting Redis Credentials

1. **Create an Upstash Account**
   - Visit [https://console.upstash.com/](https://console.upstash.com/)
   - Sign up or log in with your GitHub, Google, or email account

2. **Create a Redis Database**
   - Click "Create Database" button
   - Choose a name (e.g., `sahil-portfolio-ratelimit`)
   - Select a region close to your deployment (e.g., `us-east-1` for Vercel deployments)
   - Choose "Global" or "Regional" based on your needs
   - Free tier includes 10,000 commands per day

3. **Get Your Credentials**
   - After creation, you'll see the database dashboard
   - Find the "REST API" section
   - Copy `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`

## Local Development Setup

Add these to your `.env.local` file:

```env
UPSTASH_REDIS_REST_URL=https://your-database.upstash.io
UPSTASH_REDIS_REST_TOKEN=your_token_here
```

## Production Setup (Vercel)

1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add both variables:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
4. Redeploy your project for changes to take effect

## How It Works

- **Rate Limiting**: Uses Redis sorted sets (ZSET) with sliding window algorithm
- **Limits**: 10 requests per 60 seconds per IP address
- **Fail Open**: If Redis is unavailable, requests are allowed (graceful degradation)
- **Serverless Compatible**: Stateless design works across serverless function instances

## Testing Rate Limits

To test locally:

```bash
# Make 11 requests in quick succession
for i in {1..11}; do
  curl -X POST http://localhost:3000/api/chat \
    -H "Content-Type: application/json" \
    -d '{"message":"test","conversationHistory":[]}' \
    && echo " - Request $i"
done
```

Expected result: First 10 requests succeed (200), 11th returns 429 with `retryAfter` field.

## Troubleshooting

### "Redis credentials not configured"
- Ensure environment variables are set in `.env.local` (local) or Vercel dashboard (production)
- Check for typos in variable names

### "Redis connection failed"
- Verify credentials are correct
- Check Upstash dashboard for database status
- Ensure database region is accessible

### Rate limits not working
- Check browser console and server logs for Redis errors
- Verify Redis commands are executing (check Upstash dashboard metrics)
- With fail-open behavior, requests will work even if Redis is down

## Free Tier Limits

Upstash free tier includes:
- 10,000 commands per day
- 256 MB storage
- Perfect for small-to-medium traffic portfolios

For higher traffic, consider upgrading to a paid plan.

# KV Luxury Website - Vercel Deployment Guide

## 🚀 Production Deployment Setup

### Environment Variables Required

Create these environment variables in your Vercel dashboard:

#### Core Application
```
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=your-super-secret-key-change-this-in-production
DATABASE_URL=your-production-database-url
```

#### Payment Gateway Configuration
```
# Razorpay (if using)
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-secret

# Stripe (if using)
STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=your-stripe-webhook-secret

# PayPal (if using)
PAYPAL_CLIENT_ID=your-paypal-client-id
PAYPAL_CLIENT_SECRET=your-paypal-client-secret
PAYPAL_ENVIRONMENT=sandbox
```

#### Database Configuration
```
# For PostgreSQL (recommended for production)
DATABASE_URL=postgresql://username:password@host:port/database

# For MySQL
DATABASE_URL=mysql://username:password@host:port/database
```

### Database Setup

#### Option 1: Vercel Postgres (Recommended)
1. Go to Vercel dashboard → Storage → Create Database
2. Select PostgreSQL
3. Copy the connection string to `DATABASE_URL`
4. Run migrations: `npx prisma db push`

#### Option 2: External Database
1. Set up PostgreSQL on your preferred provider
2. Add connection string to environment variables
3. Run migrations: `npx prisma db push`

### Deployment Steps

1. **Connect GitHub Repository**
   ```bash
   git add .
   git commit -m "Ready for Vercel deployment"
   git push origin main
   ```

2. **Import Project in Vercel**
   - Go to vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variables
   - Deploy

3. **Configure Custom Domain** (Optional)
   - Add your custom domain in Vercel dashboard
   - Update DNS records
   - Update `NEXTAUTH_URL` to your custom domain

4. **Run Database Migrations**
   ```bash
   # After deployment, run migrations
   npx prisma db push
   ```

### Production Optimizations

#### Security Headers
- CORS headers configured for API routes
- Security headers set via Next.js config
- Rate limiting recommended for production

#### Performance
- Image optimization enabled
- SWC minification active
- Static generation where possible

#### SEO
- Automatic sitemap generation
- Robots.txt generation
- Meta tags configured

### Monitoring & Analytics

#### Vercel Analytics
- Built-in performance monitoring
- User analytics
- Error tracking

#### Recommended Add-ons
- Vercel Speed Insights
- Vercel Web Analytics
- Custom error monitoring (Sentry)

### Post-Deployment Checklist

- [ ] Environment variables configured
- [ ] Database connected and migrated
- [ ] Payment gateways tested
- [ ] Authentication flow working
- [ ] Admin dashboard accessible
- [ ] AI allocation system functional
- [ ] SSL certificate active
- [ ] Custom domain configured (if applicable)
- [ ] Monitoring tools set up

### Troubleshooting

#### Common Issues
1. **Database Connection Errors**
   - Verify `DATABASE_URL` format
   - Check network access rules
   - Ensure migrations ran successfully

2. **Authentication Issues**
   - Verify `NEXTAUTH_URL` matches deployment URL
   - Check `NEXTAUTH_SECRET` is set
   - Ensure callback URLs are correct

3. **Payment Gateway Errors**
   - Verify API keys are correct
   - Check webhook endpoints are accessible
   - Ensure environment matches (sandbox/live)

### Performance Tips

1. **Database Optimization**
   - Use connection pooling
   - Add proper indexes
   - Monitor query performance

2. **Caching Strategy**
   - Implement Redis for session storage
   - Cache API responses
   - Use CDN for static assets

3. **Image Optimization**
   - Use Next.js Image component
   - Implement lazy loading
   - Optimize image formats

### Scaling Considerations

1. **Database Scaling**
   - Monitor connection limits
   - Implement read replicas
   - Consider database sharding

2. **Application Scaling**
   - Use Vercel's edge functions
   - Implement horizontal scaling
   - Monitor resource usage

3. **CDN Configuration**
   - Global edge caching
   - Asset optimization
   - Geographic distribution

The application is now ready for production deployment on Vercel!

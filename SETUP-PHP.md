# KV Luxury Website - Complete PHP Backend Setup

## 🚀 Quick Start Guide

### 1. Database Setup

```bash
# Create MySQL database
mysql -u root -p
CREATE DATABASE kvmansion;
USE kvmansion;
SOURCE database/schema.sql;
```

### 2. Environment Configuration

Create `.env` file:
```bash
DB_HOST=localhost
DB_NAME=kvmansion
DB_USER=root
DB_PASSWORD=your_password
JWT_SECRET=your-super-secret-key
API_RATE_LIMIT=100
```

### 3. Web Server Configuration

#### Apache (.htaccess)
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ api/index.php [QSA,L]
```

#### Nginx
```nginx
location /api/ {
    try_files $uri $uri/ /api/index.php?$query_string;
}
```

### 4. API Testing

#### Authentication
```bash
# Register user
curl -X POST http://localhost/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123","name":"John Doe","inviteCode":"KV2024VIP"}'

# Login
curl -X POST http://localhost/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

#### Admin Operations
```bash
# Get dashboard stats (requires admin token)
curl -X GET http://localhost/api/admin/stats \
  -H "Authorization: Bearer YOUR_TOKEN"

# Create product drop
curl -X POST http://localhost/api/admin/product-drops \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Luxury Watch","category":"Accessories","price":1000,"totalQuantity":50,"dropTime":"2024-03-01 12:00:00"}'
```

#### AI Allocation
```bash
# Run AI allocation
curl -X POST http://localhost/api/admin/ai-allocate \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"productDropId":1}'
```

## 🏛️ Role-Based Access Control

### Default User Roles
- **Founder**: Full system access, user role management
- **Admin**: Product management, allocation control
- **VIP**: Enhanced product access, priority allocation
- **Member**: Basic access, standard allocation

### Permission Matrix
| Resource | Founder | Admin | VIP | Member |
|----------|---------|-------|-----|--------|
| Dashboard | ✅ | ✅ | ❌ | ❌ |
| Product Management | ✅ | ✅ | ❌ | ❌ |
| AI Allocation | ✅ | ✅ | ❌ | ❌ |
| User Management | ✅ | ❌ | ❌ | ❌ |
| View Products | ✅ | ✅ | ✅ | ✅ |
| Apply for Drops | ✅ | ✅ | ✅ | ✅ |
| Payment Processing | ✅ | ✅ | ✅ | ✅ |

## 🧠 AI Allocation System

### Scoring Algorithm
The AI allocation system uses a weighted scoring model:

```php
$weights = [
    'membership_tier' => 0.25,      // User status and history
    'purchase_history' => 0.20,     // Transaction volume
    'engagement_score' => 0.20,     // Platform activity
    'loyalty_score' => 0.15,        // Repeat engagement
    'application_quality' => 0.15,  // Response quality
    'scarcity_response' => 0.05     // Scarcity reaction
];
```

### Scarcity Multipliers
- **Low**: 1.0x (standard allocation)
- **Medium**: 1.2x (20% score boost)
- **High**: 1.5x (50% score boost)
- **Ultra**: 2.0x (100% score boost)

### Allocation Process
1. **Profile Analysis**: Comprehensive user data collection
2. **Score Calculation**: Multi-factor weighted scoring
3. **Diversity Adjustment**: Ensure fair distribution
4. **Scarcity Application**: Apply scarcity multipliers
5. **Priority Allocation**: Allocate based on scores and priority

## 📊 Database Schema Highlights

### Key Tables
- **users**: Multi-role user management
- **product_drops**: AI-configurable releases
- **drop_applications**: User applications with AI scoring
- **allocations**: AI-scored product allocations
- **transactions**: Multi-gateway payment processing
- **user_engagement**: Activity tracking
- **ai_models**: Configurable AI algorithms

### Advanced Features
- **JSON fields** for flexible data storage
- **Foreign key constraints** for data integrity
- **Optimized indexes** for performance
- **Audit trails** with timestamps

## 🔐 Security Features

### Authentication
- **Token-based sessions** with expiration
- **Password hashing** with Argon2ID
- **Session management** with secure tokens

### Authorization
- **Role-based permissions** with resource-level control
- **API endpoint protection** with permission checks
- **Input validation** and sanitization

### Security Headers
- **CORS configuration** for API access
- **Rate limiting** to prevent abuse
- **SQL injection prevention** with prepared statements

## 🌐 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - User profile
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/logout` - User logout

### Admin Endpoints
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/activity` - Recent activity
- `GET /api/admin/product-drops` - Product management
- `POST /api/admin/product-drops` - Create product
- `POST /api/admin/ai-allocate` - Run AI allocation
- `GET /api/admin/users` - User management
- `PUT /api/admin/user-role` - Update user role

### Product Endpoints
- `GET /api/product-drops/` - All active drops
- `GET /api/product-drops/{id}` - Product details
- `POST /api/product-drops/{id}/apply` - Apply for drop
- `GET /api/product-drops/my-applications` - User applications
- `GET /api/product-drops/my-allocations` - User allocations
- `GET /api/product-drops/search` - Search products

## 🚀 Production Deployment

### Requirements
- **PHP 8.0+** with PDO MySQL extension
- **MySQL 8.0+** database server
- **Apache/Nginx** web server
- **APCu** extension for caching (recommended)

### Environment Setup
1. Configure database connection
2. Set up web server rewrite rules
3. Configure environment variables
4. Set proper file permissions
5. Test API endpoints

### Performance Optimization
- **Database indexing** for fast queries
- **Connection pooling** with PDO
- **APCu caching** for rate limiting
- **Prepared statements** for security

The PHP backend is now production-ready with advanced AI allocation, comprehensive role management, and scalable architecture!

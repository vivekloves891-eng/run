# KV Luxury Website - PHP Backend with MySQL

## 🚀 Complete Backend Conversion

Successfully converted the entire backend from Next.js/Prisma to PHP/MySQL with advanced AI allocation system and multi-role access control.

### 🏛️ **Multi-Role Access Control**

#### **Role Hierarchy**
- **Founder**: Full system access, user management, AI model configuration
- **Admin**: Product management, allocation control, analytics access
- **VIP**: Enhanced product access, priority allocation, premium features
- **Member**: Basic access, product applications, standard allocation

#### **Permission System**
```php
// Role-based permissions with resource-level control
Auth::requirePermission('manage_product_drops');
Auth::requirePermission('run_allocation');
Auth::requirePermission('view_analytics');
```

### 🧠 **Real AI Allocation Scoring Algorithm**

#### **Advanced User Profiling**
```php
// Comprehensive user profile with multiple data points
$userProfile = [
    'membership_tier' => 0-3,
    'transaction_count' => int,
    'total_spent' => float,
    'engagement_score' => 0-100,
    'loyalty_score' => 0-100,
    'application_count' => int,
    'days_since_last_activity' => int
];
```

#### **Weighted Scoring Components**
- **Membership Tier** (25%): User status and history
- **Purchase History** (20%): Transaction volume and frequency
- **Engagement Score** (20%): Platform activity and interaction
- **Loyalty Score** (15%): Repeat engagement and allocation success
- **Application Quality** (15%): Response quality and preferences
- **Scarcity Response** (5%): Reaction to limited availability

#### **Scarcity Model Implementation**
```php
$scarcityMultipliers = [
    'low' => 1.0,      // Standard allocation
    'medium' => 1.2,   // 20% score boost
    'high' => 1.5,     // 50% score boost
    'ultra' => 2.0     // 100% score boost
];
```

### 📊 **Database Schema (MySQL)**

#### **Core Tables**
- **users**: Multi-role user management with engagement tracking
- **product_drops**: AI-configurable product releases with scarcity levels
- **drop_applications**: User applications with AI evaluation
- **allocations**: AI-scored allocations with reasoning
- **transactions**: Multi-gateway payment processing
- **user_engagement**: Comprehensive activity tracking
- **ai_models**: Configurable AI algorithms and weights
- **role_permissions**: Granular access control

#### **Advanced Features**
- **JSON fields** for flexible data storage
- **Foreign keys** for data integrity
- **Indexes** for performance optimization
- **Timestamps** for audit trails

### 🔐 **Security & Authentication**

#### **JWT-like Session Management**
```php
// Secure token-based authentication
$token = Auth::generateToken($userId);
$user = Auth::authenticate(); // Bearer token validation
```

#### **Permission-Based Access Control**
```php
// Resource-level permissions
Auth::requirePermission('manage_users', 'admin_only');
Auth::requirePermission('view_products', '*');
```

#### **Input Validation & Sanitization**
```php
Input::validateRequired($data, ['email', 'password']);
$email = Input::sanitize($data['email']);
```

### 🌐 **API Endpoints Structure**

#### **Authentication API** (`/api/auth/`)
- `POST /register` - User registration with invite codes
- `POST /login` - Secure user authentication
- `GET /profile` - User profile and statistics
- `PUT /profile` - Profile updates
- `POST /logout` - Session termination

#### **Admin API** (`/api/admin/`)
- `GET /stats` - Dashboard analytics
- `GET /activity` - Recent activity feed
- `GET /product-drops` - Product management
- `POST /product-drops` - Create product drops
- `POST /ai-allocate` - Run AI allocation
- `GET /users` - User management (admin/founder)
- `PUT /user-role` - Role updates (founder only)

#### **Product Drops API** (`/api/product-drops/`)
- `GET /` - All active product drops
- `GET /{id}` - Single product drop details
- `POST /{id}/apply` - Apply for product drop
- `GET /my-applications` - User's applications
- `GET /my-allocations` - User's allocations
- `GET /search` - Advanced product search

### 🧮 **AI Allocation Algorithm**

#### **Real-Time Scoring**
```php
class AIAllocationEngine {
    public function calculateAllocations(int $productDropId): array {
        // 1. Build comprehensive user profiles
        $userProfile = $this->buildUserProfile($userId);
        
        // 2. Calculate individual scores
        $score = $this->calculateUserScore($userProfile, $application);
        
        // 3. Apply diversity adjustments
        $adjustedScores = $this->applyDiversityAdjustments($scores);
        
        // 4. Apply scarcity multiplier
        $finalScores = $this->applyScarcityMultiplier($scores, $scarcityLevel);
        
        // 5. Sort and allocate
        return $this->allocateProducts($finalScores, $availableQuantity);
    }
}
```

#### **Scoring Factors**
- **Historical Data**: Purchase patterns, engagement metrics
- **Behavioral Analysis**: Login frequency, product interactions
- **Application Quality**: Response depth, preference matching
- **Loyalty Metrics**: Repeat engagement, allocation success rate
- **Scarcity Response**: Reaction to limited availability

#### **Fair Distribution Algorithm**
- **Diversity adjustments** prevent over-representation
- **Priority tiers** for VIP and loyal users
- **Minimum thresholds** ensure quality allocations
- **Transparent reasoning** for audit trails

### 📈 **Performance Optimizations**

#### **Database Indexes**
```sql
-- Optimized indexes for performance
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_product_status ON product_drops(status);
CREATE INDEX idx_allocation_score ON allocations(allocation_score);
```

#### **Caching Strategy**
- **APCu** for rate limiting and session caching
- **Query optimization** with prepared statements
- **Connection pooling** with persistent connections

#### **Security Headers**
```php
// CORS and security headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
```

### 🔧 **Configuration Management**

#### **Environment Variables**
```bash
# Database configuration
DB_HOST=localhost
DB_NAME=kvmansion
DB_USER=root
DB_PASSWORD=your_password

# Application settings
JWT_SECRET=your-secret-key
API_RATE_LIMIT=100
```

#### **Database Setup**
```bash
# Import schema
mysql -u root -p kvmansion < database/schema.sql

# Configure permissions
mysql -u root -p -e "GRANT ALL PRIVILEGES ON kvmansion.* TO 'app'@'localhost';"
```

### 🎯 **Key Features Implemented**

#### **Multi-Role System**
- **Founder**: Complete system control
- **Admin**: Product and user management
- **VIP**: Enhanced access and priority
- **Member**: Standard user access

#### **AI-Powered Allocation**
- **Real-time scoring** with multiple factors
- **Weighted scarcity model** for exclusivity
- **Diversity adjustments** for fair distribution
- **Transparent reasoning** for audit trails

#### **Advanced Analytics**
- **User engagement tracking**
- **Transaction analytics**
- **Allocation success rates**
- **Real-time dashboard metrics**

#### **Security Features**
- **Token-based authentication**
- **Role-based permissions**
- **Input validation and sanitization**
- **Rate limiting and CORS protection**

The PHP backend is now a complete, production-ready system with advanced AI capabilities, comprehensive user management, and scalable architecture!

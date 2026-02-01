# Forum ENET'COM Database Schema

## Overview
This document outlines the database schema for the Forum ENET'COM recruitment platform. The schema is designed to support three main user roles: Students, Companies, and Administrators.

## Tables

### 1. Users
Stores all user accounts (Students, Companies, Admins)

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('student', 'company', 'admin') NOT NULL,
  name VARCHAR(255) NOT NULL,
  avatar_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP,
  is_active BOOLEAN DEFAULT true
);
```

### 2. Students
Extended profile for student users

```sql
CREATE TABLE students (
  id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  school VARCHAR(255),
  field_of_study VARCHAR(255),
  graduation_year INT,
  cv_url VARCHAR(255),
  bio TEXT,
  phone VARCHAR(20),
  linkedin_url VARCHAR(255),
  github_url VARCHAR(255),
  portfolio_url VARCHAR(255),
  skills TEXT[], -- Array of skill strings
  preferred_locations TEXT[],
  profile_completion_percentage INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Companies
Extended profile for company users

```sql
CREATE TABLE companies (
  id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  company_name VARCHAR(255) UNIQUE NOT NULL,
  industry VARCHAR(255),
  company_size VARCHAR(50),
  website_url VARCHAR(255),
  logo_url VARCHAR(255),
  description TEXT,
  headquarters_location VARCHAR(255),
  phone VARCHAR(20),
  is_verified BOOLEAN DEFAULT false,
  verification_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Offers (Job/Internship Postings)
Contains all job and internship opportunities

```sql
CREATE TABLE offers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  type ENUM('PFE', 'Summer', 'CDI', 'CDD') NOT NULL,
  description TEXT NOT NULL,
  requirements TEXT[],
  location VARCHAR(255) NOT NULL,
  salary_min INT,
  salary_max INT,
  salary_currency VARCHAR(3) DEFAULT 'EUR',
  start_date DATE,
  end_date DATE,
  applications_count INT DEFAULT 0,
  views_count INT DEFAULT 0,
  status ENUM('active', 'closed', 'draft') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP
);
```

### 5. Applications
Tracks student applications to offers

```sql
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  offer_id UUID NOT NULL REFERENCES offers(id) ON DELETE CASCADE,
  status ENUM('applied', 'pending', 'interviewing', 'rejected', 'accepted') DEFAULT 'applied',
  cv_snapshot TEXT, -- Snapshot of CV at application time
  cover_letter TEXT,
  rating INT, -- 1-5 rating from company
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(student_id, offer_id)
);
```

### 6. Saved Offers
Tracks offers saved by students

```sql
CREATE TABLE saved_offers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  offer_id UUID NOT NULL REFERENCES offers(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(student_id, offer_id)
);
```

### 7. Messages
Direct messaging between students and companies

```sql
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  application_id UUID REFERENCES applications(id) ON DELETE SET NULL,
  content TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 8. Reviews and Ratings
Companies can review students and vice versa

```sql
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reviewer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reviewee_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rating INT NOT NULL, -- 1-5 stars
  title VARCHAR(255),
  comment TEXT,
  review_type ENUM('student', 'company') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 9. Admin Actions Log
Tracks all admin moderation actions

```sql
CREATE TABLE admin_actions_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action_type VARCHAR(100) NOT NULL,
  target_type VARCHAR(100), -- 'user', 'offer', 'company', etc.
  target_id UUID,
  reason TEXT,
  details JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 10. Reported Content
User reports for inappropriate content

```sql
CREATE TABLE reported_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content_type VARCHAR(100) NOT NULL, -- 'offer', 'user', 'message'
  content_id UUID NOT NULL,
  reason VARCHAR(255) NOT NULL,
  description TEXT,
  status ENUM('pending', 'reviewing', 'resolved', 'dismissed') DEFAULT 'pending',
  resolved_by UUID REFERENCES users(id) ON DELETE SET NULL,
  resolution_note TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  resolved_at TIMESTAMP
);
```

## Indexes

```sql
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_offers_company_id ON offers(company_id);
CREATE INDEX idx_offers_status ON offers(status);
CREATE INDEX idx_offers_created_at ON offers(created_at);
CREATE INDEX idx_applications_student_id ON applications(student_id);
CREATE INDEX idx_applications_offer_id ON applications(offer_id);
CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_receiver_id ON messages(receiver_id);
CREATE INDEX idx_saved_offers_student_id ON saved_offers(student_id);
CREATE INDEX idx_reported_content_status ON reported_content(status);
```

## Relationships

- Students and Companies are extended profiles of Users
- Offers belong to Companies
- Applications link Students to Offers
- Messages connect Users
- Reported Content tracks violations
- Admin Actions Log tracks moderation

## Authentication & Security

- Passwords should be hashed using bcrypt
- Implement Row Level Security (RLS) policies
- Use JWT tokens for API authentication
- Enforce HTTPS only
- Implement rate limiting on API endpoints

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh` - Refresh token

### Offers
- `GET /api/offers` - List offers
- `POST /api/offers` - Create offer (company only)
- `GET /api/offers/:id` - Get offer details
- `PUT /api/offers/:id` - Update offer
- `DELETE /api/offers/:id` - Delete offer

### Applications
- `GET /api/applications` - List applications
- `POST /api/applications` - Submit application
- `GET /api/applications/:id` - Get application details
- `PUT /api/applications/:id/status` - Update application status

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update profile
- `DELETE /api/users/:id` - Delete account

### Admin
- `GET /api/admin/users` - List all users
- `GET /api/admin/companies` - List pending companies
- `POST /api/admin/verify-company/:id` - Verify company
- `GET /api/admin/reports` - Get reported content
- `POST /api/admin/resolve-report/:id` - Resolve report

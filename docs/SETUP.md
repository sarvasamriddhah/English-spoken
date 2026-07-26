# Development Setup Guide

## Prerequisites

- Node.js 18+ or Python 3.9+
- PostgreSQL 14+
- Redis 6+
- Docker & Docker Compose (recommended)
- Git

## Quick Start with Docker

```bash
# Clone the repository
git clone https://github.com/sarvasamriddhah/English-spoken.git
cd English-spoken

# Start all services
docker-compose up -d

# Run migrations
docker-compose exec backend npm run migrate

# Application will be available at:
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000
```

## Local Development Setup

### 1. Backend Setup (Node.js + Express)

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure environment variables
# DATABASE_URL=postgresql://user:password@localhost:5432/english_fluency
# REDIS_URL=redis://localhost:6379
# GOOGLE_CLOUD_API_KEY=your_key_here
# OPENAI_API_KEY=your_key_here

# Run migrations
npm run migrate

# Seed initial data
npm run seed

# Start development server
npm run dev
# Server runs on http://localhost:5000
```

### 2. Frontend Setup (React)

```bash
cd frontend/web

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure API endpoint
# REACT_APP_API_URL=http://localhost:5000

# Start development server
npm start
# App runs on http://localhost:3000
```

### 3. Mobile Setup (React Native)

```bash
cd frontend/mobile

npm install

# For iOS
cd ios && pod install && cd ..
npm run ios

# For Android
npm run android
```

### 4. Database Setup

```bash
# Using PostgreSQL locally
psql -U postgres
CREATE DATABASE english_fluency;
\c english_fluency
\i backend/migrations/001_initial.sql
```

### 5. Redis Setup

```bash
# Using Homebrew (macOS)
brew install redis
brew services start redis

# Or using Docker
docker run -d -p 6379:6379 redis:7
```

## Environment Variables

Create a `.env` file in the backend root:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/english_fluency

# Redis
REDIS_URL=redis://localhost:6379

# API Keys
GOOGLE_CLOUD_API_KEY=your_google_cloud_key
GOOGLE_CLOUD_PROJECT_ID=your_project_id
OPENAI_API_KEY=your_openai_key
AZURE_SPEECH_KEY=your_azure_key
AZURE_SPEECH_REGION=eastus

# JWT & Security
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRY=7d

# Server
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000

# Email (for notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# Subscription (Stripe)
STRIPE_SECRET_KEY=your_stripe_key
STRIPE_PUBLISHABLE_KEY=your_stripe_public_key

# WebSocket
WEBSOCKET_URL=ws://localhost:5000
```

## Running Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend/web
npm test

# E2E tests
npm run test:e2e
```

## Linting & Formatting

```bash
# ESLint
npm run lint
npm run lint:fix

# Prettier
npm run format
```

## Database Migrations

```bash
# Create a new migration
npm run migrate:create add_new_table

# Run migrations
npm run migrate:up

# Rollback migrations
npm run migrate:down
```

## Common Issues

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### PostgreSQL Connection Error
```bash
# Check if PostgreSQL is running
ps aux | grep postgres

# Start PostgreSQL service
brew services start postgresql
```

### Redis Connection Error
```bash
# Check if Redis is running
redis-cli ping
# Should return: PONG
```

## Useful Commands

```bash
# View logs
docker-compose logs -f backend

# Access database
docker-compose exec db psql -U postgres -d english_fluency

# Clear cache
docker-compose exec redis redis-cli FLUSHALL

# Rebuild containers
docker-compose build --no-cache
```

## Next Steps

1. Review [ARCHITECTURE.md](./ARCHITECTURE.md) for system design
2. Check [API.md](./API.md) for API documentation
3. Read [FEATURES.md](./FEATURES.md) for detailed feature specs
4. Start with backend development or frontend UI implementation

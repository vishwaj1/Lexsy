# Lexsy Platform

A comprehensive legal services platform with microservices architecture.

## Project Structure

```
Lexsy/
├── auth-service/          # Authentication service
├── services/
│   └── api-gateway/      # API Gateway service
├── lexsy-web/            # Frontend web application (separate repo)
└── test/                 # Test utilities
```

## Services

### Auth Service
- User authentication and authorization
- JWT token management
- Prisma ORM with PostgreSQL
- Supabase integration

### API Gateway
- Centralized API routing
- Authentication middleware
- Request/response handling

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Docker and Docker Compose
- PostgreSQL database

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Lexsy
```

2. Install dependencies for each service:
```bash
cd auth-service && npm install
cd ../services/api-gateway && npm install
```

3. Set up environment variables:
```bash
# Copy environment files
cp auth-service/.env.example auth-service/.env
cp services/api-gateway/.env.example services/api-gateway/.env
```

4. Run with Docker Compose:
```bash
docker-compose up --build
```

## Development

Each service can be run independently:

```bash
# Auth Service
cd auth-service
npm run dev

# API Gateway
cd services/api-gateway
npm run dev
```

## License

MIT License 
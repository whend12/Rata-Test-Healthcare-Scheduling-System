# Healthcare Scheduling System - Microservices

RATA TEST - Sistem penjadwalan konsultasi healthcare berbasis microservices dengan NestJS, GraphQL, PostgreSQL, dan Docker.

## Technology Stack

- **Framework**: NestJS 10
- **API**: GraphQL dengan Apollo
- **Database**: PostgreSQL 16
- **ORM**: Prisma
- **Authentication**: JWT + Bcrypt
- **Container**: Docker & Docker Compose
- **Language**: TypeScript

## Prerequisites

- Node.js v20+
- Docker & Docker Compose
- npm atau yarn

## Instalasi & Setup

```bash
git clone https://github.com/whend12/Rata-Test-Healthcare-Scheduling-System
```

### Setup Manual

```bash
# Auth Service (Terminal 1)
cd auth-service
npm install
npx prisma migrate dev --name init
npm run start:dev

# Schedule Service  (Terminal 2)
cd schedule-service
npm install
npx prisma migrate dev --name init
npm run start:dev
```


### Use Docker Compose

```bash
# Build dan run semua services
docker-compose up --build

# Run di background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```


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

##  Arsitektur Sistem

Sistem terdiri dari 2 microservices yang berkomunikasi melalui GraphQL API:

```
┌─────────────────────────────────────────────────────────┐
│                      Client                              │
└────────────────┬────────────────────────────────┬────────┘
                 │                                │
        ┌────────▼────────┐              ┌────────▼────────┐
        │  Auth Service   │              │ Schedule Service│
        │   (Port 3001)   │              │   (Port 3002)   │
        ├─────────────────┤              ├─────────────────┤
        │ GraphQL/Apollo  │              │ GraphQL/Apollo  │
        │ JWT Auth        │◄─────────────┤ Token Validation│
        │ User Management │              │ CRUD Operations │
        └────────┬────────┘              └────────┬────────┘
                 │                                │
        ┌────────▼────────┐              ┌────────▼────────┐
        │ PostgreSQL DB   │              │ PostgreSQL DB   │
        │  (auth_service) │              │(schedule_service)
        └─────────────────┘              └─────────────────┘
```

##  API Examples

### 1. Auth Service

**Register:**

```graphql
mutation {
  register(input: { email: "user@example.com", password: "password123" }) {
    user {
      id
      email
    }
    access_token
  }
}
```

**Login:**

```graphql
mutation {
  login(input: { email: "user@example.com", password: "password123" }) {
    user {
      id
      email
    }
    access_token
  }
}
```

### 2. Schedule Service (memerlukan Authorization header)
<img width="1897" height="815" alt="image" src="https://github.com/user-attachments/assets/95a60aed-93e1-43c8-b9fb-8cbed4af721d" />



** Create Customer:**

```graphql
mutation {
  createCustomer(input: { name: "John Doe", email: "john@example.com" }) {
    id
    name
    email
  }
}
```

**Create Doctor:**

```graphql
mutation {
  createDoctor(input: { name: "Dr. Smith" }) {
    id
    name
  }
}
```

**Create Schedule:**

```graphql
mutation {
  createSchedule(
    input: {
      objective: "Consultation"
      customerId: "customer-id"
      doctorId: "doctor-id"
      scheduledAt: "2024-06-25T10:00:00Z"
    }
  ) {
    id
    objective
    scheduledAt
    customer {
      name
    }
    doctor {
      name
    }
  }
}
```

# Business Messenger

Full-stack MVP scaffold for a role-based business messenger platform.

## Stack

- Frontend: React, Vite, Tailwind CSS, React Router
- Backend: Spring Boot, Spring Security, Spring WebSocket, Spring Data JPA
- Database: PostgreSQL with Flyway migrations
- Deployment: Docker Compose

## Local Setup

```bash
cp .env.example .env
docker compose up --build
```

Frontend: http://localhost:5173  
Backend: http://localhost:8080

## Development

```bash
cd frontend
npm install
npm run dev
```

```bash
cd backend
mvn spring-boot:run
```

The current scaffold includes the role-based shell, placeholder API clients, domain entities, repositories, services, REST controllers, WebSocket config, and the initial database migration.

# Business Messenger Application Context

## 1. Project Vision

The Business Messenger Application is a production-ready web platform for structured communication between businesses and users. It should feel fast, secure, reliable, and easy to operate.

The project is intended to support three core audiences:

- Admins who monitor and manage the platform.
- Businesses who communicate with users.
- Users who message businesses and receive support.

The product should begin with a strong MVP and evolve into a scalable communication platform with analytics, moderation, notifications, and integrations.

## 2. Development Rules

### Product Rules

- Every feature must respect user roles.
- Messaging must be persistent before it is considered successfully sent.
- Users and businesses must only access conversations they are authorized to view.
- Admin features must be isolated from business and user workflows.
- File uploads must be validated before storage.
- UI states must be clear for loading, empty, error, and success cases.

### Engineering Rules

- Prefer simple, maintainable implementations over premature abstraction.
- Keep business logic in backend services, not controllers.
- Keep frontend API calls separated from presentation components.
- Use DTOs for backend request and response payloads.
- Use database migrations for schema changes.
- Write tests for authentication, authorization, and message workflows.
- Never commit secrets or real credentials.

### Documentation Rules

- Keep architecture and API decisions reflected in documentation.
- Update API docs when endpoint behavior changes.
- Update schema notes when database entities change.
- Record important tradeoffs in comments or docs where future developers will look.

## 3. Coding Standards

### Frontend Standards

- Use React functional components.
- Use Tailwind utility classes for styling.
- Keep reusable UI in `components/`.
- Keep domain-specific UI in `features/{feature}/components/`.
- Use hooks for reusable frontend logic.
- Keep API clients in feature-level API files or shared `lib/apiClient.js`.
- Prefer accessible HTML elements.
- Use controlled form components for auth and message forms.
- Use consistent loading and error components.

### Backend Standards

- Use Spring Boot conventions.
- Use constructor injection.
- Keep controllers thin.
- Keep validation close to DTOs.
- Keep authorization checks in both Spring Security configuration and service-level ownership validation.
- Use JPA repositories for persistence.
- Use Flyway or Liquibase for database migrations.
- Use global exception handling for consistent API errors.
- Use structured logging for important backend events.

### Database Standards

- Use UUID primary keys for major entities.
- Use `created_at` and `updated_at` timestamps on mutable entities.
- Add indexes for foreign keys and common query patterns.
- Avoid storing files in the database.
- Store file metadata and external storage references only.
- Use enums carefully; prefer database-compatible values that are easy to migrate.

### API Standards

- Prefix endpoints with `/api/v1`.
- Use nouns for REST resources.
- Use pagination for list endpoints.
- Return consistent error shapes.
- Validate all request payloads.
- Do not expose password hashes, token hashes, or internal secrets.
- Use ISO 8601 timestamps in API responses.

Example error response:

```json
{
  "timestamp": "2026-05-13T10:30:00Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Email is required",
  "path": "/api/v1/auth/register"
}
```

## 4. AI Agent Instructions

When an AI coding agent works on this project, it should follow these instructions:

- Read `PRD.md`, `design.md`, and `context.md` before making major changes.
- Preserve the multi-panel role model: Admin, Business, and User.
- Keep authentication and authorization central to every feature.
- Do not create messaging behavior that bypasses persistence.
- Do not introduce a second database or realtime technology unless explicitly requested.
- Follow the established folder conventions.
- Keep frontend and backend concerns separate.
- Update documentation when implementation decisions change.
- Prefer small, verifiable changes.
- Add or update tests for security-sensitive and message-related behavior.
- Do not hardcode secrets, credentials, bucket names, or JWT keys.

## 5. Folder Conventions

### Root Structure

```text
business-messenger/
  frontend/
  backend/
  docs/
  docker-compose.yml
  .env.example
  README.md
  PRD.md
  design.md
  context.md
```

### Frontend Structure

```text
frontend/
  src/
    app/
    components/
      common/
      layout/
      chat/
      forms/
      analytics/
    features/
      auth/
      admin/
      business/
      user/
      conversations/
      notifications/
    hooks/
    lib/
    styles/
```

### Backend Structure

```text
backend/
  src/
    main/
      java/
        com/company/messenger/
          config/
          auth/
          user/
          business/
          conversation/
          message/
          notification/
          file/
          analytics/
          common/
      resources/
        db/
          migration/
    test/
```

### Documentation Structure

```text
docs/
  api/
  architecture/
  deployment/
  decisions/
```

Use `docs/decisions/` for architecture decision records when meaningful technical tradeoffs are made.

## 6. Naming Conventions

### General

- Use clear, descriptive names.
- Prefer domain language from the product: user, business, admin, conversation, message, notification, attachment.
- Avoid abbreviations unless they are widely understood, such as JWT or API.

### Frontend

- Components: `PascalCase`, for example `ConversationList.jsx`.
- Hooks: `useCamelCase`, for example `useConversationSocket.js`.
- API files: `camelCaseApi.js`, for example `conversationApi.js`.
- Route constants: `UPPER_SNAKE_CASE` if centralized.
- CSS classes: Tailwind utilities; avoid custom class names unless needed.

### Backend

- Classes: `PascalCase`, for example `ConversationService`.
- Methods and variables: `camelCase`.
- DTOs: suffix with `Request` or `Response`.
- Controllers: suffix with `Controller`.
- Services: suffix with `Service`.
- Repositories: suffix with `Repository`.
- Entities: singular domain names, for example `Message`.

### Database

- Tables: `snake_case` plural names, for example `messages`.
- Columns: `snake_case`, for example `created_at`.
- Indexes: `idx_{table}_{column}`, for example `idx_messages_conversation_id`.
- Foreign keys: `{entity}_id`, for example `conversation_id`.

### Git Branches

```text
feature/authentication
feature/realtime-messaging
feature/admin-dashboard
fix/message-pagination
chore/docker-setup
docs/api-planning
```

## 7. Git Workflow

### Branching

- `main` should remain deployable.
- Feature work should happen on feature branches.
- Fixes should happen on fix branches.
- Documentation-only work can use `docs/*` branches.

### Commit Style

Use concise conventional commits:

```text
feat: add JWT authentication
feat: implement conversation inbox
fix: correct message pagination order
docs: update websocket flow
chore: add docker compose setup
test: add authorization tests
```

### Pull Request Checklist

- Feature matches PRD scope.
- Role-based authorization is verified.
- API payloads are validated.
- Database migrations are included when needed.
- Tests are added or updated.
- Documentation is updated if behavior changed.
- No secrets are committed.
- Docker setup still works.

## 8. Environment Setup Notes

### Required Tools

- Node.js LTS.
- Java 17 or newer.
- Maven.
- Docker and Docker Compose.
- PostgreSQL client tools.

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Expected local frontend URL:

```text
http://localhost:5173
```

### Backend Setup

```bash
cd backend
mvn spring-boot:run
```

Expected local backend URL:

```text
http://localhost:8080
```

### Docker Setup

```bash
docker compose up --build
```

Suggested local service URLs:

```text
Frontend: http://localhost:5173
Backend:  http://localhost:8080
Database: localhost:5432
```

### Environment File

Create `.env` from `.env.example` when environment examples are available.

Never commit real `.env` files.

```text
DATABASE_URL=jdbc:postgresql://localhost:5432/business_messenger
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=postgres
JWT_SECRET=replace-with-local-secret
JWT_ACCESS_TOKEN_TTL=900
JWT_REFRESH_TOKEN_TTL=604800
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

## 9. Collaboration Context

### Current Product Direction

The project should focus first on a clean MVP:

- Secure authentication.
- Role-based panels.
- Business-user conversation model.
- Real-time messaging.
- Persistent chat history.
- Attachments.
- Admin analytics.
- Dockerized deployment.

### Key Technical Decisions

- React + Tailwind for frontend.
- Spring Boot for backend.
- PostgreSQL as the system of record.
- WebSocket for realtime events.
- JWT for authentication.
- Cloudinary or S3 for uploaded assets.
- Docker for deployment.

### Open Decisions

- Choose Cloudinary or S3 as the first storage provider.
- Choose STOMP over WebSocket or native WebSocket message handling.
- Choose frontend server-state library.
- Choose database migration tool: Flyway or Liquibase.
- Choose production hosting platform.
- Choose analytics aggregation strategy.

### Collaboration Guidelines

- Align implementation with `PRD.md` and `design.md`.
- Discuss changes that affect authentication, data ownership, or database schema.
- Keep documentation close to implementation.
- Prefer incremental delivery over large unreviewable changes.
- Validate user-facing flows on desktop and mobile before release.

## 10. Definition of Done

A feature is considered done when:

- It meets the documented requirement.
- It respects role-based access control.
- It handles loading, success, empty, and error states.
- It persists required data correctly.
- It has relevant tests.
- It works in Docker or documented local setup.
- It does not expose secrets or unauthorized data.
- Documentation is updated when needed.

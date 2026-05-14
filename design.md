# Business Messenger Application Design

## 1. System Architecture

The application uses a React + Tailwind frontend, a Spring Boot backend, PostgreSQL for persistence, WebSocket for real-time messaging, JWT for authentication, and Cloudinary or S3 for file storage. Docker is used to run and deploy the complete system.

```text
                                      +----------------------+
                                      |  Admin / Business /  |
                                      |  User Web Browser    |
                                      +----------+-----------+
                                                 |
                              HTTPS REST + WSS   |
                                                 v
+----------------------+          +--------------+---------------+
| React + Tailwind     |          | Spring Boot Backend           |
| SPA                  |          | REST API + WebSocket          |
|                      |          | JWT Auth + RBAC               |
+----------+-----------+          +-------+------------+---------+
           |                              |            |
           | Static assets                | JPA        | Signed upload / API
           v                              v            v
+----------------------+          +-------+-----+  +---+------------------+
| CDN / Web Server     |          | PostgreSQL |  | Cloudinary / S3      |
| Nginx or Static Host |          | Database   |  | File Storage         |
+----------------------+          +-------------+  +----------------------+
```

### Core Runtime Components

- Frontend SPA: React, Tailwind, React Router, API client, WebSocket client.
- Backend API: Spring Boot controllers, services, repositories, security filters.
- Realtime Gateway: Spring WebSocket/STOMP or native WebSocket endpoints.
- Database: PostgreSQL with normalized tables and indexed message queries.
- File Storage: Cloudinary or S3 for binary assets.
- Deployment: Docker Compose for local environments and containerized production.

## 2. Frontend Architecture

### Frontend Goals

- Provide separate role-based panels.
- Keep messaging experience fast and responsive.
- Separate UI, state, API, and realtime concerns.
- Support future expansion without rewriting the shell.

### Suggested Frontend Folder Structure

```text
frontend/
  public/
  src/
    app/
      App.jsx
      router.jsx
      providers.jsx
    assets/
    components/
      common/
      layout/
      chat/
      forms/
      analytics/
    features/
      auth/
        pages/
        components/
        hooks/
        authApi.js
      admin/
        pages/
        components/
        adminApi.js
      business/
        pages/
        components/
        businessApi.js
      user/
        pages/
        components/
        userApi.js
      conversations/
        pages/
        components/
        hooks/
        conversationApi.js
        websocketClient.js
      notifications/
        components/
        notificationApi.js
    hooks/
    lib/
      apiClient.js
      tokenStorage.js
      dateFormat.js
    styles/
      index.css
    main.jsx
  package.json
  tailwind.config.js
  vite.config.js
```

### Main Frontend Modules

| Module | Responsibility |
| --- | --- |
| `auth` | Login, registration, token handling, protected routes. |
| `admin` | Admin dashboard, user/business management, analytics. |
| `business` | Business inbox, profile, customer conversations. |
| `user` | User dashboard, business selection, conversations. |
| `conversations` | Chat list, message thread, composer, attachments, WebSocket events. |
| `notifications` | In-app notification list, unread counters, realtime notification events. |

### Routing Plan

```text
/login
/register

/admin
/admin/users
/admin/businesses
/admin/conversations
/admin/analytics

/business
/business/conversations
/business/conversations/:conversationId
/business/profile

/user
/user/businesses
/user/conversations
/user/conversations/:conversationId
/user/profile
```

### Frontend State Management

For MVP, use React Query or TanStack Query for server state and lightweight local state through React context or Zustand.

Recommended state categories:

- Auth state: current user, access token, role.
- Server state: users, businesses, conversations, messages, analytics.
- Realtime state: active WebSocket connection, typing users, unread counts.
- UI state: open sidebar, selected conversation, upload progress.

### Responsive Layout

- Desktop: persistent sidebar, conversation list, and message panel.
- Tablet: collapsible sidebar with conversation panel.
- Mobile: single-column navigation with dedicated conversation detail screen.

```text
Desktop
+-------------+----------------------+---------------------------+
| Navigation  | Conversation List    | Message Thread            |
+-------------+----------------------+---------------------------+

Mobile
+------------------------------------+
| Top Bar                             |
+------------------------------------+
| Conversation List or Message View  |
+------------------------------------+
```

## 3. Backend Architecture

### Backend Goals

- Keep domain logic centralized in services.
- Protect all APIs with role-aware authorization.
- Persist messages reliably.
- Support real-time messaging through WebSocket.
- Keep modules independently testable.

### Suggested Backend Folder Structure

```text
backend/
  src/
    main/
      java/
        com/company/messenger/
          MessengerApplication.java
          config/
            SecurityConfig.java
            WebSocketConfig.java
            CorsConfig.java
          auth/
            AuthController.java
            AuthService.java
            JwtService.java
            dto/
          user/
            UserController.java
            UserService.java
            UserRepository.java
            User.java
          business/
            BusinessController.java
            BusinessService.java
            BusinessRepository.java
            Business.java
          conversation/
            ConversationController.java
            ConversationService.java
            ConversationRepository.java
            Conversation.java
          message/
            MessageController.java
            MessageService.java
            MessageRepository.java
            Message.java
          notification/
            NotificationController.java
            NotificationService.java
            NotificationRepository.java
            Notification.java
          file/
            FileController.java
            FileStorageService.java
            Attachment.java
          analytics/
            AnalyticsController.java
            AnalyticsService.java
          common/
            exception/
            response/
            validation/
      resources/
        application.yml
        db/
          migration/
    test/
  Dockerfile
  pom.xml
```

### Backend Layering

```text
Controller
  |
  v
DTO validation
  |
  v
Service layer
  |
  v
Repository layer
  |
  v
PostgreSQL
```

### Domain Modules

| Module | Responsibility |
| --- | --- |
| Auth | Login, registration, JWT creation, refresh tokens. |
| User | End-user profiles and account operations. |
| Business | Business profiles and business account operations. |
| Conversation | Conversation creation, participant validation, inbox queries. |
| Message | Message persistence, delivery state, read state. |
| Notification | Notification creation, read state, realtime dispatch. |
| File | Upload validation, external storage integration, attachment records. |
| Analytics | Admin metrics and reporting queries. |

## 4. Database Design

### Entity Relationship Overview

```text
users
  | 1
  |------< conversations >------| 1
                                  businesses

conversations
  | 1
  |------< messages
              | 1
              |------< attachments

users
  | 1
  |------< notifications

users
  | 1
  |------< refresh_tokens
```

### Schema Ideas

#### `users`

| Column | Type | Notes |
| --- | --- | --- |
| id | UUID | Primary key |
| name | VARCHAR(120) | Required |
| email | VARCHAR(180) | Unique, required |
| password_hash | VARCHAR(255) | Required |
| role | VARCHAR(30) | ADMIN, BUSINESS, USER |
| status | VARCHAR(30) | ACTIVE, SUSPENDED, DELETED |
| created_at | TIMESTAMP | Required |
| updated_at | TIMESTAMP | Required |

#### `businesses`

| Column | Type | Notes |
| --- | --- | --- |
| id | UUID | Primary key |
| owner_user_id | UUID | FK to users |
| name | VARCHAR(160) | Required |
| description | TEXT | Optional |
| logo_url | TEXT | Optional |
| status | VARCHAR(30) | ACTIVE, PENDING, SUSPENDED |
| created_at | TIMESTAMP | Required |
| updated_at | TIMESTAMP | Required |

#### `conversations`

| Column | Type | Notes |
| --- | --- | --- |
| id | UUID | Primary key |
| user_id | UUID | FK to users |
| business_id | UUID | FK to businesses |
| status | VARCHAR(30) | OPEN, CLOSED, ARCHIVED |
| last_message_at | TIMESTAMP | Indexed |
| created_at | TIMESTAMP | Required |
| updated_at | TIMESTAMP | Required |

#### `messages`

| Column | Type | Notes |
| --- | --- | --- |
| id | UUID | Primary key |
| conversation_id | UUID | FK to conversations |
| sender_user_id | UUID | FK to users |
| message_type | VARCHAR(30) | TEXT, IMAGE, FILE, SYSTEM |
| body | TEXT | Nullable when attachment-only |
| status | VARCHAR(30) | SENT, DELIVERED, READ |
| created_at | TIMESTAMP | Indexed |
| updated_at | TIMESTAMP | Required |

#### `attachments`

| Column | Type | Notes |
| --- | --- | --- |
| id | UUID | Primary key |
| message_id | UUID | FK to messages |
| storage_provider | VARCHAR(30) | CLOUDINARY or S3 |
| storage_key | TEXT | Provider object key |
| url | TEXT | Public or signed URL |
| mime_type | VARCHAR(120) | Required |
| file_size | BIGINT | Required |
| created_at | TIMESTAMP | Required |

#### `notifications`

| Column | Type | Notes |
| --- | --- | --- |
| id | UUID | Primary key |
| recipient_user_id | UUID | FK to users |
| type | VARCHAR(50) | NEW_MESSAGE, SYSTEM, ADMIN_ALERT |
| title | VARCHAR(160) | Required |
| body | TEXT | Optional |
| read_at | TIMESTAMP | Nullable |
| created_at | TIMESTAMP | Required |

#### `refresh_tokens`

| Column | Type | Notes |
| --- | --- | --- |
| id | UUID | Primary key |
| user_id | UUID | FK to users |
| token_hash | VARCHAR(255) | Required |
| expires_at | TIMESTAMP | Required |
| revoked_at | TIMESTAMP | Nullable |
| created_at | TIMESTAMP | Required |

### Indexing Strategy

- `users.email` unique index.
- `businesses.owner_user_id` index.
- `conversations.user_id` index.
- `conversations.business_id` index.
- `conversations.last_message_at` index.
- `messages.conversation_id, messages.created_at` composite index.
- `notifications.recipient_user_id, notifications.read_at` composite index.

## 5. API Structure

### API Versioning

All REST endpoints should be prefixed with:

```text
/api/v1
```

### Authentication APIs

| Method | Endpoint | Description | Access |
| --- | --- | --- | --- |
| POST | `/api/v1/auth/register` | Register account | Public |
| POST | `/api/v1/auth/login` | Login | Public |
| POST | `/api/v1/auth/refresh` | Refresh access token | Public |
| POST | `/api/v1/auth/logout` | Revoke refresh token | Authenticated |
| GET | `/api/v1/auth/me` | Current user profile | Authenticated |

### Admin APIs

| Method | Endpoint | Description | Access |
| --- | --- | --- | --- |
| GET | `/api/v1/admin/users` | List users | Admin |
| GET | `/api/v1/admin/businesses` | List businesses | Admin |
| GET | `/api/v1/admin/conversations` | List conversation metadata | Admin |
| GET | `/api/v1/admin/analytics/summary` | Dashboard metrics | Admin |
| GET | `/api/v1/admin/analytics/messages` | Message volume metrics | Admin |

### Business APIs

| Method | Endpoint | Description | Access |
| --- | --- | --- | --- |
| GET | `/api/v1/business/profile` | Get business profile | Business |
| PATCH | `/api/v1/business/profile` | Update business profile | Business |
| GET | `/api/v1/business/conversations` | Business inbox | Business |
| GET | `/api/v1/business/conversations/{id}` | Conversation detail | Business |

### User APIs

| Method | Endpoint | Description | Access |
| --- | --- | --- | --- |
| GET | `/api/v1/users/profile` | Get user profile | User |
| PATCH | `/api/v1/users/profile` | Update user profile | User |
| GET | `/api/v1/users/businesses` | List available businesses | User |
| POST | `/api/v1/users/conversations` | Start conversation | User |
| GET | `/api/v1/users/conversations` | User conversation list | User |

### Conversation and Message APIs

| Method | Endpoint | Description | Access |
| --- | --- | --- | --- |
| GET | `/api/v1/conversations/{id}/messages` | Paginated message history | Participant or Admin |
| POST | `/api/v1/conversations/{id}/messages` | Send message through REST fallback | Participant |
| PATCH | `/api/v1/conversations/{id}/read` | Mark conversation as read | Participant |
| POST | `/api/v1/conversations/{id}/attachments` | Upload attachment | Participant |

### Notification APIs

| Method | Endpoint | Description | Access |
| --- | --- | --- | --- |
| GET | `/api/v1/notifications` | List notifications | Authenticated |
| PATCH | `/api/v1/notifications/{id}/read` | Mark notification read | Owner |
| PATCH | `/api/v1/notifications/read-all` | Mark all read | Authenticated |

### Example Message Payload

```json
{
  "conversationId": "2c7bd118-37d5-42c9-82f2-71855049c743",
  "messageType": "TEXT",
  "body": "Hello, I need help with my order.",
  "attachmentIds": []
}
```

## 6. WebSocket Flow

### Connection

```text
Client
  |
  | Connect with JWT
  v
WebSocket Endpoint /ws
  |
  | Validate token
  v
Associate connection with user identity and role
```

### Suggested Topics

```text
/topic/conversations/{conversationId}
/user/queue/notifications
/user/queue/messages
/topic/admin/activity
```

### Send Message Flow

```text
Sender Client
  |
  | SEND /app/conversations/{id}/messages
  v
Spring WebSocket Controller
  |
  v
ConversationService validates participant
  |
  v
MessageService persists message
  |
  v
NotificationService creates notification
  |
  +--> Broadcast to /topic/conversations/{id}
  |
  +--> Send notification to recipient queue
```

### Typing Indicator Flow

```text
Client typing
  |
  | SEND /app/conversations/{id}/typing
  v
Backend validates participant
  |
  v
Broadcast typing event to other participant
```

### Reconnection Strategy

- Client reconnects with exponential backoff.
- After reconnect, client refetches latest conversation list.
- Active conversation reloads messages after the last known timestamp.
- Duplicate messages are deduplicated by message ID.

## 7. Security Design

### Authentication

- Use JWT access tokens for API and WebSocket authentication.
- Use refresh tokens for session continuity.
- Store password hashes using BCrypt.
- Keep access token expiration short.
- Store refresh token hashes, not raw refresh tokens.

### Authorization

```text
Admin:
  - Full platform analytics visibility.
  - User and business listing.
  - Conversation metadata visibility.

Business:
  - Own business profile.
  - Conversations linked to owned business.
  - Messages in owned business conversations.

User:
  - Own profile.
  - Own conversations.
  - Messages in own conversations.
```

### API Protection

- Validate role using Spring Security.
- Validate resource ownership in service layer.
- Reject unauthorized conversation access.
- Rate-limit login and message APIs in future production hardening.
- Sanitize file names and validate MIME types.

### File Security

- Limit upload size.
- Allow only approved MIME types.
- Store binaries outside the application server.
- Persist only metadata and provider URLs.
- Prefer signed upload URLs or backend-mediated upload for sensitive files.

## 8. Deployment Design

### Docker Services

```text
+------------------+
| frontend          |
| React build/Nginx |
+---------+--------+
          |
          v
+---------+--------+
| backend           |
| Spring Boot       |
+---------+--------+
          |
          v
+---------+--------+
| postgres          |
| PostgreSQL        |
+------------------+
```

### Suggested Root Folder Structure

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

### Environment Variables

```text
DATABASE_URL=
DATABASE_USERNAME=
DATABASE_PASSWORD=
JWT_SECRET=
JWT_ACCESS_TOKEN_TTL=
JWT_REFRESH_TOKEN_TTL=
CORS_ALLOWED_ORIGINS=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_REGION=
S3_BUCKET=
```

### Production Notes

- Serve frontend through CDN or Nginx.
- Run backend as stateless containers.
- Use managed PostgreSQL for production.
- Store secrets in a secret manager.
- Use object storage for uploads.
- Add centralized logs and metrics.
- Terminate TLS at load balancer or reverse proxy.

## 9. UI/UX Notes

### Global Principles

- Keep panels role-specific and task-focused.
- Prioritize fast access to conversations.
- Use consistent empty, loading, error, and success states.
- Avoid hiding critical message actions behind complex menus.
- Make unread and active states visually distinct.

### Admin Panel

- Dashboard summary at the top.
- Recent activity table.
- User and business management tables.
- Analytics charts for message volume and active conversations.
- Filters for status, date range, and account type.

### Business Panel

- Inbox-first layout.
- Conversation list with user name, latest message, unread count, and timestamp.
- Message thread with attachment previews.
- Business profile settings.
- Optional analytics summary for response time and conversation volume.

### User Panel

- Simple list of available businesses.
- Clear entry point to start or continue a conversation.
- Chat UI optimized for mobile.
- Notification badges for unread responses.

## 10. Future Scaling Notes

### Backend Scaling

- Add Redis for distributed WebSocket session coordination.
- Add a message broker such as RabbitMQ or Kafka for async events.
- Move notification delivery into background workers.
- Add read replicas for analytics-heavy queries.
- Use database partitioning or archival strategy for very large message tables.

### Realtime Scaling

```text
Client Connections
        |
        v
Load Balancer with sticky sessions or shared session strategy
        |
        v
+---------------+   Redis Pub/Sub   +---------------+
| Backend Node  | <---------------> | Backend Node  |
+---------------+                   +---------------+
        |                                   |
        +---------------+-------------------+
                        v
                    PostgreSQL
```

### Data Scaling

- Archive old messages into cheaper storage if needed.
- Add full-text search with PostgreSQL search or OpenSearch.
- Use materialized views for analytics.
- Introduce event tables for auditability.

### Security Scaling

- Add audit logs for admin actions.
- Add account lockout and suspicious login detection.
- Add file scanning pipeline.
- Add consent and retention controls.
- Add enterprise SSO support.

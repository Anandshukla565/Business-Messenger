create table users (
  id uuid primary key,
  name varchar(120) not null,
  email varchar(180) not null unique,
  password_hash varchar(255) not null,
  role varchar(30) not null,
  status varchar(30) not null,
  created_at timestamp not null,
  updated_at timestamp not null
);

create table businesses (
  id uuid primary key,
  owner_user_id uuid not null references users(id),
  name varchar(160) not null,
  description text,
  logo_url text,
  status varchar(30) not null,
  created_at timestamp not null,
  updated_at timestamp not null
);

create table conversations (
  id uuid primary key,
  user_id uuid not null references users(id),
  business_id uuid not null references businesses(id),
  status varchar(30) not null,
  last_message_at timestamp,
  created_at timestamp not null,
  updated_at timestamp not null
);

create table messages (
  id uuid primary key,
  conversation_id uuid not null references conversations(id),
  sender_user_id uuid not null references users(id),
  message_type varchar(30) not null,
  body text,
  status varchar(30) not null,
  created_at timestamp not null,
  updated_at timestamp not null
);

create table attachments (
  id uuid primary key,
  message_id uuid not null references messages(id),
  storage_provider varchar(30) not null,
  storage_key text not null,
  url text not null,
  mime_type varchar(120) not null,
  file_size bigint not null,
  created_at timestamp not null
);

create table notifications (
  id uuid primary key,
  recipient_user_id uuid not null references users(id),
  type varchar(50) not null,
  title varchar(160) not null,
  body text,
  read_at timestamp,
  created_at timestamp not null
);

create table refresh_tokens (
  id uuid primary key,
  user_id uuid not null references users(id),
  token_hash varchar(255) not null,
  expires_at timestamp not null,
  revoked_at timestamp,
  created_at timestamp not null
);

create index idx_businesses_owner_user_id on businesses(owner_user_id);
create index idx_conversations_user_id on conversations(user_id);
create index idx_conversations_business_id on conversations(business_id);
create index idx_conversations_last_message_at on conversations(last_message_at);
create index idx_messages_conversation_id_created_at on messages(conversation_id, created_at);
create index idx_notifications_recipient_user_id_read_at on notifications(recipient_user_id, read_at);

package com.company.messenger.message;

import com.company.messenger.conversation.Conversation;
import com.company.messenger.user.User;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "messages")
public class Message {
  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  private UUID id;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "conversation_id")
  private Conversation conversation;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "sender_user_id")
  private User sender;

  @Enumerated(EnumType.STRING)
  @Column(name = "message_type", nullable = false, length = 30)
  private MessageType messageType = MessageType.TEXT;

  @Column(columnDefinition = "text")
  private String body;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false, length = 30)
  private MessageStatus status = MessageStatus.SENT;

  @Column(name = "created_at", nullable = false)
  private Instant createdAt = Instant.now();

  @Column(name = "updated_at", nullable = false)
  private Instant updatedAt = Instant.now();

  public UUID getId() { return id; }
  public String getBody() { return body; }
  public void setBody(String body) { this.body = body; }
  public Conversation getConversation() { return conversation; }
  public void setConversation(Conversation conversation) { this.conversation = conversation; }
  public User getSender() { return sender; }
  public void setSender(User sender) { this.sender = sender; }
  public Instant getCreatedAt() { return createdAt; }
  public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
  public MessageStatus getStatus() { return status; }
  public void setStatus(MessageStatus status) { this.status = status; }
}

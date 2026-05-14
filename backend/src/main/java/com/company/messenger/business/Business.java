package com.company.messenger.business;

import com.company.messenger.user.User;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "businesses")
public class Business {
  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  private UUID id;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "owner_user_id")
  private User owner;

  @Column(nullable = false, length = 160)
  private String name;

  @Column(columnDefinition = "text")
  private String description;

  @Column(name = "logo_url", columnDefinition = "text")
  private String logoUrl;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false, length = 30)
  private BusinessStatus status = BusinessStatus.PENDING;

  @Column(name = "created_at", nullable = false)
  private Instant createdAt = Instant.now();

  @Column(name = "updated_at", nullable = false)
  private Instant updatedAt = Instant.now();

  public UUID getId() { return id; }
  public User getOwner() { return owner; }
  public void setOwner(User owner) { this.owner = owner; }
  public String getName() { return name; }
  public void setName(String name) { this.name = name; }
  public BusinessStatus getStatus() { return status; }
  public void setStatus(BusinessStatus status) { this.status = status; }
}

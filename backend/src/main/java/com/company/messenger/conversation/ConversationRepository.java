package com.company.messenger.conversation;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ConversationRepository extends JpaRepository<Conversation, UUID> {
  Optional<Conversation> findByUserIdAndBusinessId(UUID userId, UUID businessId);
  List<Conversation> findByUserIdOrderByLastMessageAtDesc(UUID userId);
  List<Conversation> findByBusinessIdOrderByLastMessageAtDesc(UUID businessId);
  long countByStatus(ConversationStatus status);
}

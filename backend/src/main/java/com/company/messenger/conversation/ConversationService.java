package com.company.messenger.conversation;

import com.company.messenger.business.Business;
import com.company.messenger.business.BusinessRepository;
import com.company.messenger.user.User;
import com.company.messenger.user.UserRepository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ConversationService {
    private final ConversationRepository conversationRepository;
    private final BusinessRepository businessRepository;
    private final UserRepository userRepository;

    public ConversationService(ConversationRepository conversationRepository, 
                               BusinessRepository businessRepository, 
                               UserRepository userRepository) {
        this.conversationRepository = conversationRepository;
        this.businessRepository = businessRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public Conversation getOrCreateConversation(UUID userId, UUID businessId) {
        Optional<Conversation> existing = conversationRepository.findByUserIdAndBusinessId(userId, businessId);
        if (existing.isPresent()) {
            return existing.get();
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Business business = businessRepository.findById(businessId)
                .orElseThrow(() -> new RuntimeException("Business not found"));

        Conversation conversation = new Conversation();
        conversation.setUser(user);
        conversation.setBusiness(business);
        
        return conversationRepository.save(conversation);
    }

    public List<Conversation> findByUser(UUID userId) {
        return conversationRepository.findByUserIdOrderByLastMessageAtDesc(userId);
    }

    public List<Conversation> findByBusiness(UUID businessId) {
        return conversationRepository.findByBusinessIdOrderByLastMessageAtDesc(businessId);
    }
    
    public Optional<Conversation> findById(UUID id) {
        return conversationRepository.findById(id);
    }
}

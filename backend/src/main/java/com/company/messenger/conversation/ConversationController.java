package com.company.messenger.conversation;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1")
public class ConversationController {
  private final ConversationRepository conversationRepository;

  public ConversationController(ConversationRepository conversationRepository) {
    this.conversationRepository = conversationRepository;
  }

  @GetMapping("/admin/conversations")
  List<Conversation> listForAdmin() {
    return conversationRepository.findAll();
  }

  @GetMapping("/business/conversations")
  List<Conversation> listForBusiness() {
    return conversationRepository.findAll();
  }

  @GetMapping("/users/conversations")
  List<Conversation> listForUser() {
    return conversationRepository.findAll();
  }
}

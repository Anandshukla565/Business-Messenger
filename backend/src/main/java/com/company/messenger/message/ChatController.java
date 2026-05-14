package com.company.messenger.message;

import java.util.UUID;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
public class ChatController {
    private final MessageService messageService;
    private final SimpMessagingTemplate messagingTemplate;

    public ChatController(MessageService messageService, SimpMessagingTemplate messagingTemplate) {
        this.messageService = messageService;
        this.messagingTemplate = messagingTemplate;
    }

    @MessageMapping("/chat/{conversationId}")
    public void handleMessage(@DestinationVariable UUID conversationId, @Payload ChatMessageRequest request) {
        Message saved = messageService.saveMessage(conversationId, request.senderId(), request.body());
        
        ChatMessageResponse response = new ChatMessageResponse(
            saved.getId(),
            saved.getConversation().getId(),
            saved.getSender().getId(),
            saved.getSender().getName(),
            saved.getBody(),
            saved.getCreatedAt().toString()
        );

        messagingTemplate.convertAndSend("/topic/conversations/" + conversationId, response);
    }

    public record ChatMessageRequest(UUID senderId, String body) {}
    public record ChatMessageResponse(UUID id, UUID conversationId, UUID senderId, String senderName, String body, String timestamp) {}
}

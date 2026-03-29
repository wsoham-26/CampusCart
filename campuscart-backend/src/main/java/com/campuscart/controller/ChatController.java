package com.campuscart.controller;

import com.campuscart.model.Message;
import com.campuscart.repository.MessageRepository;
import com.campuscart.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
public class ChatController {

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @Autowired
    private MessageRepository messageRepository;

    @Autowired
    private UserRepository userRepository;

    @MessageMapping("/chat")
    public void processMessage(@Payload Message message) {
        // Save message to database
        Message saved = messageRepository.save(message);

        // Send to receiver's queue
        messagingTemplate.convertAndSendToUser(
                message.getReceiver().getId().toString(),"/queue/messages",
                saved
        );
    }
}

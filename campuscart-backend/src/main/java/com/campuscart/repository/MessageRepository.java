package com.campuscart.repository;

import com.campuscart.model.Message;
import com.campuscart.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MessageRepository extends JpaRepository<Message, Long> {
    List<Message> findBySenderAndReceiverOrReceiverAndSenderOrderByTimestampAsc(
            User sender1, User receiver1, 
            User receiver2, User sender2);
}

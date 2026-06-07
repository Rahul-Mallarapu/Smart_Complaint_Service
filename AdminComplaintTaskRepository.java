package com.example.java.demo.smart_complaint_management_system.Repositories;

import com.example.java.demo.smart_complaint_management_system.Entites.AdminComplaintTask;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface AdminComplaintTaskRepository extends JpaRepository<AdminComplaintTask, Long> {
    List<AdminComplaintTask> findByResolvedFalseAndUserNotifiedOfFailureFalse();
    Optional<AdminComplaintTask> findByComplaintIdAndResolvedFalse(Long complaintId);

    Optional<AdminComplaintTask> findByUserEmailAndUserNotifiedOfFailureTrueAndFailureNotifiedAtBetween(
            String userEmail,
            LocalDateTime start,
            LocalDateTime end
    );
}
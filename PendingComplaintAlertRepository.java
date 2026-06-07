package com.example.java.demo.smart_complaint_management_system.Repositories;

import com.example.java.demo.smart_complaint_management_system.Entites.PendingComplaintAlert;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PendingComplaintAlertRepository extends JpaRepository<PendingComplaintAlert, Long> {
    List<PendingComplaintAlert> findByAdminNotifiedFalse();

    Optional<PendingComplaintAlert> findByUserEmailAndUserNotifiedOfClosureTrue(String userEmail);
}

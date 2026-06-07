package com.example.java.demo.smart_complaint_management_system.Repositories;

import com.example.java.demo.smart_complaint_management_system.Entites.BlacklistedStaff;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BlacklistedStaffRepository extends JpaRepository<BlacklistedStaff, Long> {
    boolean existsByEmail(String email);
}
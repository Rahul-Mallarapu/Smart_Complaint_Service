package com.example.java.demo.smart_complaint_management_system.Services;

import com.example.java.demo.smart_complaint_management_system.Repositories.DepartmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DepartmentService {

    @Autowired
    private DepartmentRepository departmentRepository;

    public List<String> findAllDepartments() {
        return departmentRepository.findAllDepartments();
    }
}

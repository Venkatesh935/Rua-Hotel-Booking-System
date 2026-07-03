package com.venkatesh.Rua;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AdminService {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminService(AdminRepository adminRepository,
                        PasswordEncoder passwordEncoder) {
        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public Admin createAdmin(String username, String rawPassword) {
        if (username == null || username.isBlank()) {
            throw new RuntimeException("Username is required");
        }

        if (rawPassword == null || rawPassword.isBlank()) {
            throw new RuntimeException("Password is required");
        }

        String cleanUsername = username.trim();

        Optional<Admin> existingAdmin = adminRepository.findByUsername(cleanUsername);

        if (existingAdmin.isPresent()) {
            throw new RuntimeException("Username already exists");
        }

        Admin admin = new Admin();
        admin.setUsername(cleanUsername);
        admin.setPassword(passwordEncoder.encode(rawPassword.trim()));

        return adminRepository.save(admin);
    }

    public boolean login(String username, String rawPassword) {
        if (username == null || username.isBlank()) {
            return false;
        }

        if (rawPassword == null || rawPassword.isBlank()) {
            return false;
        }

        Optional<Admin> adminOptional =
                adminRepository.findByUsername(username.trim());

        if (adminOptional.isEmpty()) {
            return false;
        }

        Admin admin = adminOptional.get();

        return passwordEncoder.matches(rawPassword.trim(), admin.getPassword());
    }

    public boolean resetPassword(String username, String newPassword) {
        if (username == null || username.isBlank()) {
            return false;
        }

        if (newPassword == null || newPassword.isBlank()) {
            return false;
        }

        Optional<Admin> adminOptional =
                adminRepository.findByUsername(username.trim());

        if (adminOptional.isEmpty()) {
            return false;
        }

        Admin admin = adminOptional.get();
        admin.setPassword(passwordEncoder.encode(newPassword.trim()));
        adminRepository.save(admin);

        return true;
    }

    public long countAdmins() {
        return adminRepository.count();
    }
}
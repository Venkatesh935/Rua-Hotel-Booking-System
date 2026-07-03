package com.venkatesh.Rua;

import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;
    private final AdminRepository adminRepository;

    public AdminController(AdminService adminService,
                           AdminRepository adminRepository) {
        this.adminService = adminService;
        this.adminRepository = adminRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Admin admin, HttpSession session) {

        boolean isValid = adminService.login(
                admin.getUsername(),
                admin.getPassword()
        );

        if (!isValid) {
            return ResponseEntity.ok(Map.of(
                    "success", false,
                    "message", "Invalid username or password"
            ));
        }

        session.setAttribute("adminUsername", admin.getUsername());

        return ResponseEntity.ok(Map.of(
                "success", true,
                "username", admin.getUsername(),
                "message", "Login successful"
        ));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody Admin admin) {

        boolean resetSuccess = adminService.resetPassword(
                admin.getUsername(),
                admin.getPassword()
        );

        if (!resetSuccess) {
            return ResponseEntity.ok(Map.of(
                    "success", false,
                    "message", "Admin username not found"
            ));
        }

        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Password reset successfully"
        ));
    }

    @GetMapping("/session")
    public ResponseEntity<?> checkSession(HttpSession session) {
        Object adminUsername = session.getAttribute("adminUsername");

        if (adminUsername != null) {
            return ResponseEntity.ok(Map.of(
                    "authenticated", true,
                    "username", adminUsername.toString()
            ));
        }

        return ResponseEntity.ok(Map.of(
                "authenticated", false
        ));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        session.invalidate();

        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Logged out successfully"
        ));
    }

    @GetMapping("/count")
    public ResponseEntity<?> countAdmins() {
        return ResponseEntity.ok(Map.of(
                "count", adminService.countAdmins()
        ));
    }
}
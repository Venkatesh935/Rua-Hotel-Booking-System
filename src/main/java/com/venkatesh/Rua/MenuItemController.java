package com.venkatesh.Rua;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/menu")
public class MenuItemController {

    private final MenuItemService menuItemService;

    public MenuItemController(MenuItemService menuItemService) {
        this.menuItemService = menuItemService;
    }

    @GetMapping
    public ResponseEntity<List<MenuItem>> getAllMenuItems() {
        return ResponseEntity.ok(menuItemService.getAllMenuItems());
    }

    // Normal JSON add - optional
    @PostMapping
    public ResponseEntity<MenuItem> addMenuItem(@RequestBody MenuItem menuItem) {
        return ResponseEntity.ok(menuItemService.saveMenuItem(menuItem));
    }

    // Add menu item with image
    @PostMapping("/upload")
    public ResponseEntity<?> uploadMenuItem(
            @RequestParam("name") String name,
            @RequestParam("category") String category,
            @RequestParam("price") Double price,
            @RequestParam("badge") String badge,
            @RequestParam("description") String description,
            @RequestParam("image") MultipartFile image) {

        try {
            if (image == null || image.isEmpty()) {
                return ResponseEntity.badRequest().body("Image file is required");
            }

            String uploadDir = System.getProperty("user.dir") + "/uploads/";
            File dir = new File(uploadDir);

            if (!dir.exists()) {
                dir.mkdirs();
            }

            String fileName = UUID.randomUUID() + "_" + image.getOriginalFilename();
            File destinationFile = new File(uploadDir + fileName);
            image.transferTo(destinationFile);

            MenuItem item = new MenuItem();
            item.setName(name);
            item.setCategory(category);
            item.setPrice(price);
            item.setBadge(badge);
            item.setDescription(description);
            item.setImagePath("/uploads/" + fileName);

            menuItemService.saveMenuItem(item);

            return ResponseEntity.ok("Menu item uploaded successfully");

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("Failed to upload menu item");
        }
    }

    // Update menu item without image
    @PutMapping("/{id}")
    public ResponseEntity<?> updateMenuItem(@PathVariable Long id,
                                            @RequestBody MenuItem updatedItem) {

        Optional<MenuItem> optional = menuItemService.getMenuItemById(id);

        if (optional.isEmpty()) {
            return ResponseEntity.badRequest().body("Menu item not found");
        }

        MenuItem item = optional.get();
        item.setName(updatedItem.getName());
        item.setCategory(updatedItem.getCategory());
        item.setPrice(updatedItem.getPrice());
        item.setBadge(updatedItem.getBadge());
        item.setDescription(updatedItem.getDescription());

        // keep existing image
        if (updatedItem.getImagePath() != null) {
            item.setImagePath(updatedItem.getImagePath());
        }

        menuItemService.saveMenuItem(item);
        return ResponseEntity.ok("Menu item updated successfully");
    }

    // Update menu item with optional image
    @PutMapping("/{id}/upload")
    public ResponseEntity<?> updateMenuItemWithImage(
            @PathVariable Long id,
            @RequestParam("name") String name,
            @RequestParam("category") String category,
            @RequestParam("price") Double price,
            @RequestParam("badge") String badge,
            @RequestParam("description") String description,
            @RequestParam(value = "image", required = false) MultipartFile image) {

        try {
            Optional<MenuItem> optional = menuItemService.getMenuItemById(id);

            if (optional.isEmpty()) {
                return ResponseEntity.badRequest().body("Menu item not found");
            }

            MenuItem item = optional.get();
            item.setName(name);
            item.setCategory(category);
            item.setPrice(price);
            item.setBadge(badge);
            item.setDescription(description);

            if (image != null && !image.isEmpty()) {
                String uploadDir = System.getProperty("user.dir") + "/uploads/";
                File dir = new File(uploadDir);

                if (!dir.exists()) {
                    dir.mkdirs();
                }

                String fileName = UUID.randomUUID() + "_" + image.getOriginalFilename();
                File destinationFile = new File(uploadDir + fileName);
                image.transferTo(destinationFile);

                item.setImagePath("/uploads/" + fileName);
            }

            menuItemService.saveMenuItem(item);

            return ResponseEntity.ok("Menu item updated successfully");

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("Failed to update menu item");
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMenuItem(@PathVariable Long id) {
        Optional<MenuItem> optional = menuItemService.getMenuItemById(id);

        if (optional.isEmpty()) {
            return ResponseEntity.badRequest().body("Menu item not found");
        }

        menuItemService.deleteMenuItem(id);
        return ResponseEntity.ok("Menu item deleted successfully");
    }
}
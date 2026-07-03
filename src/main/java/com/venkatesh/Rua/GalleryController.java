package com.venkatesh.Rua;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/gallery")
public class GalleryController {

    private final GalleryService galleryService;

    public GalleryController(GalleryService galleryService) {
        this.galleryService = galleryService;
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadGalleryImage(
            @RequestParam("title") String title,
            @RequestParam("category") String category,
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

            Gallery gallery = new Gallery();
            gallery.setTitle(title);
            gallery.setCategory(category);
            gallery.setImagePath("/uploads/" + fileName);

            galleryService.saveGallery(gallery);

            return ResponseEntity.ok("Gallery image uploaded successfully");
        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("Failed to upload image");
        }
    }

    @GetMapping
    public ResponseEntity<List<Gallery>> getAllGalleryItems() {
        return ResponseEntity.ok(galleryService.getAllGalleryItems());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateGalleryItem(
            @PathVariable Long id,
            @RequestParam("title") String title,
            @RequestParam("category") String category,
            @RequestParam(value = "image", required = false) MultipartFile image) {

        try {
            Optional<Gallery> optionalGallery = galleryService.getGalleryById(id);

            if (optionalGallery.isEmpty()) {
                return ResponseEntity.badRequest().body("Gallery item not found");
            }

            Gallery gallery = optionalGallery.get();
            gallery.setTitle(title);
            gallery.setCategory(category);

            if (image != null && !image.isEmpty()) {
                String uploadDir = System.getProperty("user.dir") + "/uploads/";
                File dir = new File(uploadDir);
                if (!dir.exists()) {
                    dir.mkdirs();
                }

                String fileName = UUID.randomUUID() + "_" + image.getOriginalFilename();
                File destinationFile = new File(uploadDir + fileName);
                image.transferTo(destinationFile);

                gallery.setImagePath("/uploads/" + fileName);
            }

            galleryService.saveGallery(gallery);

            return ResponseEntity.ok("Gallery item updated successfully");
        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("Failed to update gallery item");
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteGalleryItem(@PathVariable Long id) {
        Optional<Gallery> optionalGallery = galleryService.getGalleryById(id);

        if (optionalGallery.isEmpty()) {
            return ResponseEntity.badRequest().body("Gallery item not found");
        }

        galleryService.deleteGalleryItem(id);
        return ResponseEntity.ok("Gallery item deleted successfully");
    }
}
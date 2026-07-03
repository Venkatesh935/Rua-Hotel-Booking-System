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
@RequestMapping("/api/banner")
public class BannerController {

    private final BannerService bannerService;

    public BannerController(BannerService bannerService) {
        this.bannerService = bannerService;
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadBanner(
            @RequestParam("tag") String tag,
            @RequestParam("title") String title,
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

            Banner banner = new Banner();
            banner.setTag(tag);
            banner.setTitle(title);
            banner.setDescription(description);
            banner.setImagePath("/uploads/" + fileName);

            bannerService.saveBanner(banner);

            return ResponseEntity.ok("Banner uploaded successfully");
        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("Failed to upload banner image");
        }
    }

    @GetMapping
    public ResponseEntity<List<Banner>> getAllBanners() {
        return ResponseEntity.ok(bannerService.getAllBanners());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBanner(@PathVariable Long id) {
        Optional<Banner> optionalBanner = bannerService.getBannerById(id);

        if (optionalBanner.isEmpty()) {
            return ResponseEntity.badRequest().body("Banner not found");
        }

        bannerService.deleteBanner(id);
        return ResponseEntity.ok("Banner deleted successfully");
    }
}

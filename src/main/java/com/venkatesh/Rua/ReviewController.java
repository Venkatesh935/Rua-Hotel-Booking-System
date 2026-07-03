package com.venkatesh.Rua;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    // Public endpoint for submitting a review
    @PostMapping
    public ResponseEntity<?> submitReview(@Valid @RequestBody Review review) {
        try {
            return ResponseEntity.ok(reviewService.saveReview(review));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to submit review: " + e.getMessage());
        }
    }

    // Public endpoint to get only approved reviews
    @GetMapping("/approved")
    public ResponseEntity<List<Review>> getApprovedReviews() {
        return ResponseEntity.ok(reviewService.getApprovedReviews());
    }

    // Admin endpoint to get all reviews
    @GetMapping
    public ResponseEntity<List<Review>> getAllReviews() {
        return ResponseEntity.ok(reviewService.getAllReviews());
    }

    // Admin endpoint to update status (approve/reject)
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateReviewStatus(@PathVariable Long id, @RequestParam String status) {
        try {
            return ResponseEntity.ok(reviewService.updateReviewStatus(id, status));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to update review");
        }
    }

    // Admin endpoint to delete review
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteReview(@PathVariable Long id) {
        try {
            reviewService.deleteReview(id);
            return ResponseEntity.ok("Review deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to delete review");
        }
    }
}

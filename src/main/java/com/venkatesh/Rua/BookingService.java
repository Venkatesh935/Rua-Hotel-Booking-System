package com.venkatesh.Rua;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final JavaMailSender mailSender;

    public BookingService(BookingRepository bookingRepository, JavaMailSender mailSender) {
        this.bookingRepository = bookingRepository;
        this.mailSender = mailSender;
    }

    public Booking saveBooking(Booking booking) {
        if (booking.getStatus() == null || booking.getStatus().isBlank()) {
            booking.setStatus("PENDING");
        }
        Booking savedBooking = bookingRepository.save(booking);
        
        sendBookingConfirmationEmail(savedBooking);
        
        return savedBooking;
    }

    private void sendBookingConfirmationEmail(Booking booking) {
        if (booking.getEmail() != null && !booking.getEmail().isBlank()) {
            try {
                SimpleMailMessage message = new SimpleMailMessage();
                message.setTo(booking.getEmail());
                message.setSubject("Rua Restaurant - Booking Confirmation");
                message.setText("Dear " + booking.getFullName() + ",\n\n" +
                        "Your table booking at Rua has been successfully received.\n" +
                        "Date: " + booking.getBookingDate() + "\n" +
                        "Time: " + booking.getBookingTime() + "\n" +
                        "Guests: " + booking.getGuestCount() + "\n\n" +
                        "We look forward to serving you!\n\n" +
                        "Best Regards,\nThe Rua Team");
                
                mailSender.send(message);
            } catch (Exception e) {
                // Log the error, but don't prevent the booking from succeeding if email fails
                System.err.println("Failed to send booking confirmation email: " + e.getMessage());
            }
        }
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Booking updateBookingStatus(Long id, String status) {
        Booking booking = bookingRepository.findById(id).orElseThrow(() -> new RuntimeException("Booking not found"));
        booking.setStatus(status);
        Booking savedBooking = bookingRepository.save(booking);

        if ("CONFIRMED".equalsIgnoreCase(status)) {
            sendBookingApprovedEmail(savedBooking);
        }

        return savedBooking;
    }

    private void sendBookingApprovedEmail(Booking booking) {
        if (booking.getEmail() != null && !booking.getEmail().isBlank()) {
            try {
                SimpleMailMessage message = new SimpleMailMessage();
                message.setTo(booking.getEmail());
                message.setSubject("Rua Restaurant - Table Confirmed!");
                message.setText("Dear " + booking.getFullName() + ",\n\n" +
                        "Great news! Your table booking at Rua has been CONFIRMED.\n" +
                        "Date: " + booking.getBookingDate() + "\n" +
                        "Time: " + booking.getBookingTime() + "\n" +
                        "Guests: " + booking.getGuestCount() + "\n\n" +
                        "We look forward to hosting you. See you soon!\n\n" +
                        "Best Regards,\nThe Rua Team");
                
                mailSender.send(message);
            } catch (Exception e) {
                System.err.println("Failed to send booking approval email: " + e.getMessage());
            }
        }
    }

    public void deleteBooking(Long id) {
        bookingRepository.deleteById(id);
    }
}
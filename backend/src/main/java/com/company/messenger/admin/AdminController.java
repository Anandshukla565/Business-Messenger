package com.company.messenger.admin;

import com.company.messenger.business.Business;
import com.company.messenger.business.BusinessRepository;
import com.company.messenger.business.BusinessStatus;
import com.company.messenger.conversation.ConversationRepository;
import com.company.messenger.conversation.ConversationStatus;
import com.company.messenger.review.Review;
import com.company.messenger.review.ReviewRepository;
import com.company.messenger.user.User;
import com.company.messenger.user.UserRepository;
import com.company.messenger.user.UserRole;
import com.company.messenger.user.UserStatus;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin")
public class AdminController {
    private final UserRepository userRepository;
    private final BusinessRepository businessRepository;
    private final ReviewRepository reviewRepository;
    private final ConversationRepository conversationRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminController(UserRepository userRepository,
                           BusinessRepository businessRepository,
                           ReviewRepository reviewRepository,
                           ConversationRepository conversationRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.businessRepository = businessRepository;
        this.reviewRepository = reviewRepository;
        this.conversationRepository = conversationRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping("/dashboard")
    public AdminDashboardResponse getDashboard() {
        List<User> users = userRepository.findAll();
        long dailyGrowth = users.stream()
                .filter(user -> user.getCreatedAt().isAfter(Instant.now().minus(1, ChronoUnit.DAYS)))
                .count();

        return new AdminDashboardResponse(
                userRepository.count(),
                businessRepository.count(),
                userRepository.countByRole(UserRole.BUSINESS),
                conversationRepository.countByStatus(ConversationStatus.OPEN),
                0,
                reviewRepository.count(),
                dailyGrowth,
                "Operational",
                users.stream().map(user -> new ChartPoint(user.getName(), 1)).toList(),
                List.of(
                        new ChartPoint("Mon", 0),
                        new ChartPoint("Tue", 0),
                        new ChartPoint("Wed", 0),
                        new ChartPoint("Thu", 0),
                        new ChartPoint("Fri", 0)
                ),
                List.of(
                        new ChartPoint("Open", conversationRepository.countByStatus(ConversationStatus.OPEN)),
                        new ChartPoint("Closed", conversationRepository.countByStatus(ConversationStatus.CLOSED)),
                        new ChartPoint("Archived", conversationRepository.countByStatus(ConversationStatus.ARCHIVED))
                ),
                List.of(
                        new ChartPoint("Users", userRepository.countByRole(UserRole.USER)),
                        new ChartPoint("Agents", userRepository.countByRole(UserRole.BUSINESS)),
                        new ChartPoint("Admins", userRepository.countByRole(UserRole.ADMIN))
                )
        );
    }

    @GetMapping("/users")
    public List<AdminUserResponse> getAllUsers() {
        return userRepository.findAll().stream()
                .map(AdminController::toAdminUserResponse)
                .toList();
    }

    @PatchMapping("/users/{id}/status")
    public AdminUserResponse updateUserStatus(@PathVariable UUID id, @RequestParam UserStatus status) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setStatus(status);
        return toAdminUserResponse(userRepository.save(user));
    }

    @DeleteMapping("/users/{id}")
    public void deleteUser(@PathVariable UUID id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setStatus(UserStatus.DELETED);
        userRepository.save(user);
    }

    @PostMapping("/users/{id}/reset-password")
    public AdminUserResponse resetPassword(@PathVariable UUID id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setPasswordHash(passwordEncoder.encode("password123"));
        return toAdminUserResponse(userRepository.save(user));
    }

    @GetMapping("/businesses")
    public List<Business> getAllBusinesses() {
        return businessRepository.findAll();
    }

    @PatchMapping("/businesses/{id}/status")
    public Business updateBusinessStatus(@PathVariable UUID id, @RequestParam BusinessStatus status) {
        Business business = businessRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Business not found"));
        business.setStatus(status);
        return businessRepository.save(business);
    }

    @GetMapping("/reviews")
    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    @DeleteMapping("/reviews/{id}")
    public void deleteReview(@PathVariable UUID id) {
        reviewRepository.deleteById(id);
    }

    private static AdminUserResponse toAdminUserResponse(User user) {
        return new AdminUserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole().name(),
                user.getStatus().name(),
                user.getCreatedAt());
    }

    public record AdminUserResponse(
            UUID id,
            String name,
            String email,
            String role,
            String status,
            Instant joined) {}

    public record AdminDashboardResponse(
            long totalUsers,
            long totalBusinesses,
            long totalAgents,
            long activeChats,
            long revenue,
            long openTickets,
            long dailyGrowth,
            String systemStatus,
            List<ChartPoint> userGrowth,
            List<ChartPoint> revenueGraph,
            List<ChartPoint> ticketAnalytics,
            List<ChartPoint> activeSessions) {}

    public record ChartPoint(String label, long value) {}
}

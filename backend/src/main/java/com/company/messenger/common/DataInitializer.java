package com.company.messenger.common;

import com.company.messenger.business.Business;
import com.company.messenger.business.BusinessRepository;
import com.company.messenger.business.BusinessStatus;
import com.company.messenger.user.User;
import com.company.messenger.user.UserRepository;
import com.company.messenger.user.UserRole;
import com.company.messenger.user.UserStatus;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    private final BusinessRepository businessRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(BusinessRepository businessRepository, 
                           UserRepository userRepository, 
                           PasswordEncoder passwordEncoder) {
        this.businessRepository = businessRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) return;

        User admin = new User();
        admin.setName("Admin User");
        admin.setEmail("admin@example.com");
        admin.setPasswordHash(passwordEncoder.encode("password123"));
        admin.setRole(UserRole.ADMIN);
        admin.setStatus(UserStatus.ACTIVE);
        userRepository.save(admin);

        User bizOwner = new User();
        bizOwner.setName("Business Owner");
        bizOwner.setEmail("biz@example.com");
        bizOwner.setPasswordHash(passwordEncoder.encode("password123"));
        bizOwner.setRole(UserRole.BUSINESS);
        bizOwner.setStatus(UserStatus.ACTIVE);
        userRepository.save(bizOwner);

        Business b1 = new Business();
        b1.setName("Northstar Supplies");
        b1.setOwner(bizOwner);
        b1.setStatus(BusinessStatus.ACTIVE);
        businessRepository.save(b1);

        Business b2 = new Business();
        b2.setName("Bright Studio");
        b2.setOwner(bizOwner);
        b2.setStatus(BusinessStatus.ACTIVE);
        businessRepository.save(b2);

        Business b3 = new Business();
        b3.setName("Metro Services");
        b3.setOwner(bizOwner);
        b3.setStatus(BusinessStatus.ACTIVE);
        businessRepository.save(b3);
    }
}

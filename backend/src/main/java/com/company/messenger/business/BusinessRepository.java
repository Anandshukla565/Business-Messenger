package com.company.messenger.business;

import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BusinessRepository extends JpaRepository<Business, UUID> {
  long countByStatus(BusinessStatus status);
}

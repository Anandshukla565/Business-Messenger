package com.company.messenger.business;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1")
public class BusinessController {
  private final BusinessRepository businessRepository;

  public BusinessController(BusinessRepository businessRepository) {
    this.businessRepository = businessRepository;
  }

  @GetMapping("/users/businesses")
  List<Business> listForUsers() {
    return businessRepository.findAll();
  }
}

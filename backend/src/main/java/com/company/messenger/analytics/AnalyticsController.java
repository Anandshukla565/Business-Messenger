package com.company.messenger.analytics;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin/analytics")
public class AnalyticsController {
  @GetMapping("/summary")
  Map<String, Integer> summary() {
    return Map.of(
        "users", 0,
        "businesses", 0,
        "conversations", 0,
        "messages", 0);
  }
}

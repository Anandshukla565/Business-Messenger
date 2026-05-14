package com.company.messenger.file;

import com.company.messenger.common.response.ApiMessage;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/conversations/{conversationId}/attachments")
public class FileController {
  @PostMapping
  ApiMessage uploadPlaceholder() {
    return new ApiMessage("Attachment upload provider is not configured yet.");
  }
}

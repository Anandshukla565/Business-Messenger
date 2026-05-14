import { apiClient } from "../../lib/apiClient";

export function getMessages(conversationId) {
  return apiClient(`/conversations/${conversationId}/messages`);
}

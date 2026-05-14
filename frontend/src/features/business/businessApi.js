import { apiClient } from "../../lib/apiClient";

export function getBusinessConversations() {
  return apiClient("/business/conversations");
}

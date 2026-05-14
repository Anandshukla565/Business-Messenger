import { apiClient } from "../../lib/apiClient";

export function getBusinesses() {
  return apiClient("/users/businesses");
}

import { apiClient } from "../../lib/apiClient";

export function getAnalyticsSummary() {
  return apiClient("/admin/analytics/summary");
}

export function getAdminDashboard() {
  return apiClient("/admin/dashboard");
}

export function getAdminUsers() {
  return apiClient("/admin/users");
}

export function updateUserStatus(userId, status) {
  return apiClient(`/admin/users/${userId}/status?status=${status}`, {
    method: "PATCH",
  });
}

export function deleteUser(userId) {
  return apiClient(`/admin/users/${userId}`, {
    method: "DELETE",
  });
}

export function resetUserPassword(userId) {
  return apiClient(`/admin/users/${userId}/reset-password`, {
    method: "POST",
  });
}

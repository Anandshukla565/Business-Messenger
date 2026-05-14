import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "../features/auth/pages/LoginPage.jsx";
import RegisterPage from "../features/auth/pages/RegisterPage.jsx";
import AdminDashboard from "../features/admin/pages/AdminDashboard.jsx";
import AdminUsersPage from "../features/admin/pages/AdminUsersPage.jsx";
import AdminBusinessesPage from "../features/admin/pages/AdminBusinessesPage.jsx";
import AdminReviewsPage from "../features/admin/pages/AdminReviewsPage.jsx";
import BusinessInbox from "../features/business/pages/BusinessInbox.jsx";
import UserHome from "../features/user/pages/UserHome.jsx";
import ConversationPage from "../features/conversations/pages/ConversationPage.jsx";
import ProfilePage from "../features/user/pages/ProfilePage.jsx";
import AlertsPage from "../features/notifications/pages/AlertsPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      
      {/* Admin Routes */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/users" element={<AdminUsersPage />} />
      <Route path="/admin/businesses" element={<AdminBusinessesPage />} />
      <Route path="/admin/reviews" element={<AdminReviewsPage />} />
      
      {/* Business Routes */}
      <Route path="/business" element={<BusinessInbox />} />
      <Route path="/business/conversations/:conversationId" element={<BusinessInbox />} />
      <Route path="/business/profile" element={<ProfilePage role="business" />} />
      <Route path="/business/notifications" element={<AlertsPage role="business" />} />

      {/* User Routes */}
      <Route path="/user" element={<UserHome />} />
      <Route path="/user/conversations" element={<BusinessInbox role="user" />} />
      <Route path="/user/conversations/:conversationId" element={<BusinessInbox role="user" />} />
      <Route path="/user/profile" element={<ProfilePage role="user" />} />
      <Route path="/user/notifications" element={<AlertsPage role="user" />} />

      <Route path="/conversations/:conversationId" element={<ConversationPage />} />
    </Routes>
  );
}

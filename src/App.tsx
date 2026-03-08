import { HashRouter, Routes, Route } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./contexts/AuthContext.tsx";
import { queryClient } from "./lib/queryClient.ts";
import { ProtectedRoute } from "./components/auth/ProtectedRoute.tsx";
import { RoleGuard } from "./components/auth/RoleGuard.tsx";
import { AppLayout } from "./components/layout/AppLayout.tsx";
import { LoginPage } from "./pages/LoginPage.tsx";
import { NotFoundPage } from "./pages/NotFoundPage.tsx";
import { UnauthorizedPage } from "./pages/UnauthorizedPage.tsx";
import { ROUTES } from "./config/routes.ts";
import { UserRole } from "./config/roles.ts";

import { DashboardRouter } from "./pages/dashboard/DashboardRouter.tsx";
import { TeamManagementPage } from "./pages/admin/TeamManagementPage.tsx";
import { TeamDetailPage } from "./pages/admin/TeamDetailPage.tsx";
import { UserManagementPage } from "./pages/admin/UserManagementPage.tsx";
import { UserDetailPage } from "./pages/admin/UserDetailPage.tsx";
import { SessionListPage } from "./pages/coach/SessionListPage.tsx";
import { SessionCreatePage } from "./pages/coach/SessionCreatePage.tsx";
import { PerformanceEntryPage } from "./pages/coach/PerformanceEntryPage.tsx";
import { AthleteProgressPage } from "./pages/coach/AthleteProgressPage.tsx";
import { MedicalEntryPage } from "./pages/medical/MedicalEntryPage.tsx";
import { HealthEntryPage } from "./pages/medical/HealthEntryPage.tsx";
import { PDFUploadPage } from "./pages/medical/PDFUploadPage.tsx";
import { AthleteHealthPage } from "./pages/medical/AthleteHealthPage.tsx";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <HashRouter>
          <Routes>
            <Route path={ROUTES.LOGIN} element={<LoginPage />} />
            <Route path={ROUTES.UNAUTHORIZED} element={<UnauthorizedPage />} />

            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout />}>
                {/* Dashboard + Athletes list: all roles */}
                <Route
                  element={
                    <RoleGuard
                      allowedRoles={[
                        UserRole.ADMIN,
                        UserRole.COACH,
                        UserRole.MEDICAL_STAFF,
                        UserRole.ATHLETE,
                      ]}
                    />
                  }
                >
                  <Route path={ROUTES.DASHBOARD} element={<DashboardRouter />} />
                  <Route path={ROUTES.ATHLETES} element={<AthleteProgressPage />} />
                  <Route path={ROUTES.ATHLETE_DETAIL} element={<AthleteProgressPage />} />
                </Route>

                {/* Admin routes: admin only */}
                <Route
                  element={<RoleGuard allowedRoles={[UserRole.ADMIN]} />}
                >
                  <Route path={ROUTES.TEAMS} element={<TeamManagementPage />} />
                  <Route path={ROUTES.TEAM_DETAIL} element={<TeamDetailPage />} />
                  <Route path={ROUTES.USERS} element={<UserManagementPage />} />
                  <Route path={ROUTES.USER_DETAIL} element={<UserDetailPage />} />
                </Route>

                {/* Coach routes: admin, coach */}
                <Route
                  element={
                    <RoleGuard allowedRoles={[UserRole.ADMIN, UserRole.COACH]} />
                  }
                >
                  <Route path={ROUTES.SESSIONS} element={<SessionListPage />} />
                  <Route path={ROUTES.SESSION_NEW} element={<SessionCreatePage />} />
                  <Route path={ROUTES.SESSION_DETAIL} element={<PerformanceEntryPage />} />
                </Route>

                {/* Medical routes: admin, medical_staff */}
                <Route
                  element={
                    <RoleGuard
                      allowedRoles={[UserRole.ADMIN, UserRole.MEDICAL_STAFF]}
                    />
                  }
                >
                  <Route path={ROUTES.MEDICAL} element={<MedicalEntryPage />} />
                  <Route path={ROUTES.MEDICAL_NEW} element={<MedicalEntryPage />} />
                  <Route path={ROUTES.MEDICAL_HEALTH} element={<HealthEntryPage />} />
                  <Route path={ROUTES.MEDICAL_DETAIL} element={<AthleteHealthPage />} />
                  <Route path="/medical/upload" element={<PDFUploadPage />} />
                </Route>
              </Route>
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </HashRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;

import { useAuth } from "../../hooks/useAuth.ts";
import { UserRole } from "../../config/roles.ts";
import { AdminDashboard } from "./AdminDashboard.tsx";
import { CoachDashboard } from "./CoachDashboard.tsx";
import { MedicalDashboard } from "./MedicalDashboard.tsx";
import { AthleteDashboard } from "./AthleteDashboard.tsx";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner.tsx";

export function DashboardRouter() {
  const { role } = useAuth();

  if (!role) return <LoadingSpinner fullPage />;

  switch (role) {
    case UserRole.ADMIN:
      return <AdminDashboard />;
    case UserRole.COACH:
      return <CoachDashboard />;
    case UserRole.MEDICAL_STAFF:
      return <MedicalDashboard />;
    case UserRole.ATHLETE:
      return <AthleteDashboard />;
    default:
      return <AthleteDashboard />;
  }
}

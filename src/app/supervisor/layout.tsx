import { DashboardLayout } from "@/components/dashboard-layout";
import { supervisors } from "@/lib/data";

export default function SupervisorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supervisorUser = supervisors[0];
  const navItems = [
    { href: "/supervisor/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
    { href: "#", label: "Worker Map", icon: "Map" },
    { href: "#", label: "Approvals", icon: "UserCheck" },
  ];

  return (
    <DashboardLayout
      user={{ name: supervisorUser.name, avatarUrl: supervisorUser.avatarUrl, email: `${supervisorUser.uuid}@verishift.com` }}
      navItems={navItems}
      role="supervisor"
    >
      {children}
    </DashboardLayout>
  );
}

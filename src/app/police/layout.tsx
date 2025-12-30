import { DashboardLayout } from "@/components/dashboard-layout";
import { police } from "@/lib/data";

export default function PoliceDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const policeUser = police[0];
  const navItems = [
    { href: "/police/dashboard", label: "On-Shift Workers", icon: "LayoutDashboard" },
    { href: "/police/verify", label: "Verify Worker", icon: "ShieldCheck" },
  ];

  return (
    <DashboardLayout
      user={{ name: policeUser.name, avatarUrl: policeUser.avatarUrl, email: `${policeUser.uuid}@verishift.com` }}
      navItems={navItems}
      role="police"
    >
      {children}
    </DashboardLayout>
  );
}

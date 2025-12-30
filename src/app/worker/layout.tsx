import { DashboardLayout } from "@/components/dashboard-layout";
import { workers } from "@/lib/data";

export default function WorkerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const workerUser = workers[0];
  const navItems = [
    { href: "/worker/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
    { href: "/worker/start-shift", label: "Start Shift", icon: "PlayCircle" },
    { href: "#", label: "Shift History", icon: "History" },
  ];

  return (
    <DashboardLayout
      user={{ name: workerUser.name, avatarUrl: workerUser.avatarUrl, email: `${workerUser.uuid}@verishift.com` }}
      navItems={navItems}
      role="worker"
    >
      {children}
    </DashboardLayout>
  );
}

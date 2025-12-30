import { LoginForm } from "@/components/auth/login-form";

export default function SupervisorLoginPage() {
  return (
    <LoginForm
      role="supervisor"
      title="Supervisor Login"
      description="Access the dashboard to manage and monitor worker shifts."
      defaultUUID="supervisor123"
      defaultPassword="pass123"
    />
  );
}

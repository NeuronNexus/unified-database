import { LoginForm } from "@/components/auth/login-form";

export default function WorkerLoginPage() {
  return (
    <LoginForm
      role="worker"
      title="Worker Login"
      description="Enter your credentials to access your shift dashboard."
      defaultUUID="worker123"
      defaultPassword="pass123"
    />
  );
}

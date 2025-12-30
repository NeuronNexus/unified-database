import { LoginForm } from "@/components/auth/login-form";

export default function PoliceLoginPage() {
  return (
    <LoginForm
      role="police"
      title="Police Department"
      description="Enter your credentials to access the secure dashboard."
      defaultUUID="police123"
      defaultPassword="pass123"
    />
  );
}

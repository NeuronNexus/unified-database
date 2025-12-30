import Link from "next/link";
import { ArrowRight, Fingerprint, Shield, User, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { VeriShiftLogo } from "@/components/icons";

const roles = [
  {
    name: "Worker",
    href: "/login/worker",
    icon: User,
    description: "Log in to start and manage your shifts.",
  },
  {
    name: "Supervisor",
    href: "/login/supervisor",
    icon: Users,
    description: "Approve shifts and monitor your team.",
  },
  {
    name: "Police",
    href: "/login/police",
    icon: Shield,
    description: "Access the dashboard for worker verification and risk assessment.",
  },
  {
    name: "Public Verification",
    href: "/verify/worker-jane-doe",
    icon: Fingerprint,
    description: "Scan a QR code to verify a worker's identity.",
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-4xl text-center">
        <div className="mb-12 flex flex-col items-center gap-4">
          <VeriShiftLogo className="h-16 w-16 text-primary" />
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl font-headline">
            Welcome to VeriShift
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Secure and seamless identity verification for the modern workforce. Select your role to get started.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((role) => (
            <Card key={role.name} className="group transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="flex flex-col items-center justify-center text-center p-6">
                <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <role.icon className="h-8 w-8" />
                </div>
                <CardTitle className="text-xl font-semibold font-headline">{role.name}</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0 text-center">
                <p className="text-muted-foreground mb-6">{role.description}</p>
                <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href={role.href}>
                    Proceed <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}

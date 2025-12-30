import { VeriShiftLogo } from "@/components/icons";
import Link from "next/link";

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
       <div className="absolute top-8 left-8">
        <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
            <VeriShiftLogo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-headline">VeriShift</span>
        </Link>
      </div>
      {children}
    </div>
  );
}

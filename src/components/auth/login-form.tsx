"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { UserRole } from "@/lib/types";
import { ArrowRight, LogIn } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  uuid: z.string().min(1, "UUID is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormProps = {
  role: UserRole;
  title: string;
  description: string;
  defaultUUID: string;
  defaultPassword?: string;
};

export function LoginForm({ role, title, description, defaultUUID, defaultPassword }: LoginFormProps) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      uuid: defaultUUID,
      password: defaultPassword || "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
        title: "Login Successful",
        description: `Welcome! Redirecting to your dashboard...`,
    })
    // In a real app, you'd authenticate here.
    // For this scaffold, we'll just redirect.
    router.push(`/${role}/dashboard`);
  }

  return (
    <Card className="w-full max-w-sm shadow-2xl">
      <CardHeader>
        <CardTitle className="text-2xl font-bold font-headline">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="uuid"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Unique User ID</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., worker123" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" size="lg">
              <LogIn className="mr-2 h-4 w-4" />
              Sign In
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Bot, FileText, LayoutDashboard, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/icons";

export default function Home() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd have validation and an API call here.
    // For this demo, we'll just navigate to the dashboard.
    router.push("/dashboard");
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <div
        className="absolute inset-0 -z-10 h-full w-full bg-background 
        bg-[radial-gradient(#0d1d33_1px,transparent_1px)] 
        [background-size:16px_16px]"
      />

      <header className="px-4 lg:px-6 h-14 flex items-center">
        <a className="flex items-center justify-center" href="#">
          <Logo className="h-6 w-6 text-primary" />
          <span className="sr-only">CyberSafe Defence</span>
        </a>
      </header>

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    Defence Cyber Incident & Safety Portal
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    AI-powered threat detection for those who defend us.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <FeatureCard
                    icon={<FileText className="h-8 w-8 text-accent" />}
                    title="Secure Complaint Intake"
                    description="Submit and track multi-format cyber complaints."
                  />
                  <FeatureCard
                    icon={<Bot className="h-8 w-8 text-accent" />}
                    title="AI Threat Analysis"
                    description="Get instant alerts and recommendations."
                  />
                  <FeatureCard
                    icon={<LayoutDashboard className="h-8 w-8 text-accent" />}
                    title="CERT Dashboard"
                    description="View risk-ranked incidents for defence teams."
                  />
                </div>
              </div>
              <Card className="mx-auto max-w-sm w-full bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl">Login</CardTitle>
                  <CardDescription>
                    Enter your credentials to access the portal.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleLogin} className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="m@example.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="grid gap-2">
                      <div className="flex items-center">
                        <Label htmlFor="password">Password</Label>
                      </div>
                      <Input
                        id="password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-black">
                      Login
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="flex flex-col items-start space-y-2 rounded-lg p-4 transition-colors">
      <div className="p-2 bg-muted rounded-full">
        {icon}
      </div>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

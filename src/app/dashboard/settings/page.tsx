import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="flex-1 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>
            Manage your account and application settings. This section is under construction.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <p>Future home of user profile settings, notification preferences, and more.</p>
        </CardContent>
      </Card>
    </div>
  );
}

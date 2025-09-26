import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function CertReviewPage() {
  return (
    <div className="flex-1 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>CERT Review</CardTitle>
          <CardDescription>
            Dashboard for defence CERT teams. This section is under construction.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <p>Future home of the advanced CERT review dashboard and incident management tools.</p>
        </CardContent>
      </Card>
    </div>
  );
}

import {
  AlertTriangle,
  ArrowUpRight,
  ShieldAlert,
  ShieldCheck,
  ShieldClose,
  ShieldQuestion,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  activeAlerts,
  casesByPriority,
  casesByPriorityConfig,
  incidentTrends,
  incidentTrendsConfig,
  incidentsByType,
  incidentsByTypeConfig,
  latestIncidents,
  statsCards,
} from "@/lib/mock-data";
import { CasesByPriorityChart } from "@/components/dashboard/cases-by-priority-chart";
import { IncidentsByTypeChart } from "@/components/dashboard/incidents-by-type-chart";
import { IncidentTrendsChart } from "@/components/dashboard/incident-trends-chart";

export default function DashboardPage() {
  const getPriorityBadgeVariant = (priority: string) => {
    switch (priority) {
      case "Critical":
        return "destructive";
      case "High":
        return "default";
      case "Medium":
        return "secondary";
      case "Low":
        return "outline";
      default:
        return "outline";
    }
  };

  const getAlertIcon = (risk: string) => {
    switch (risk) {
      case "Critical":
        return <ShieldAlert className="h-5 w-5 text-destructive" />;
      case "High":
        return <ShieldClose className="h-5 w-5 text-yellow-500" />;
      case "Medium":
        return <ShieldQuestion className="h-5 w-5 text-blue-500" />;
      case "Low":
        return <ShieldCheck className="h-5 w-5 text-green-500" />;
      default:
        return <ShieldQuestion className="h-5 w-5 text-muted-foreground" />;
    }
  };

  return (
    <div className="flex-1 space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {statsCards.map((card, index) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {card.title}
              </CardTitle>
              {index === 2 ? (
                <div className="relative">
                  <AlertTriangle className="h-4 w-4 text-accent" />
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
                  </span>
                </div>
              ) : (
                <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
              )}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground">
                {card.change} {card.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Incident Trends</CardTitle>
            <CardDescription>Incidents reported over the last 12 months.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <IncidentTrendsChart data={incidentTrends} config={incidentTrendsConfig} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Incidents by Type</CardTitle>
            <CardDescription>Distribution of incident types.</CardDescription>
          </CardHeader>
          <CardContent>
            <IncidentsByTypeChart data={incidentsByType} config={incidentsByTypeConfig} />
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-3">
            <CardHeader>
                <CardTitle>Cases by Priority</CardTitle>
                <CardDescription>Number of open cases by priority level.</CardDescription>
            </CardHeader>
            <CardContent>
                <CasesByPriorityChart data={casesByPriority} config={casesByPriorityConfig} />
            </CardContent>
        </Card>
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Latest Incidents</CardTitle>
            <CardDescription>
              A list of the most recently updated incidents.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Last Update</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {latestIncidents.map((incident) => (
                  <TableRow key={incident.id}>
                    <TableCell className="font-medium">{incident.id}</TableCell>
                    <TableCell>{incident.status}</TableCell>
                    <TableCell>{incident.type}</TableCell>
                    <TableCell>
                      <Badge variant={getPriorityBadgeVariant(incident.priority)}>
                        {incident.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>{incident.assignedTo}</TableCell>
                    <TableCell>{incident.lastUpdate}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
       <Card>
            <CardHeader>
                <CardTitle>Real-Time Active Alerts</CardTitle>
                <CardDescription>Critical events requiring immediate attention.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {activeAlerts.map(alert => (
                    <div key={alert.id} className="flex items-start gap-4">
                        <div className="mt-1">{getAlertIcon(alert.risk)}</div>
                        <div className="flex-1">
                            <p className="font-medium">{alert.description}</p>
                            <p className="text-sm text-muted-foreground">
                                <span className="font-semibold">{alert.id}</span> - {alert.timestamp}
                            </p>
                        </div>
                        <Badge variant={alert.mitigation === 'Pending' ? 'destructive' : 'secondary'}>{alert.mitigation}</Badge>
                    </div>
                ))}
            </CardContent>
        </Card>
    </div>
  );
}

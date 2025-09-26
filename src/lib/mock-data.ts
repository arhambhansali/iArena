export const statsCards = [
  {
    title: "Total Incidents Reported",
    value: "1,284",
    change: "+12.5%",
    description: "since last month",
  },
  {
    title: "Open Investigations",
    value: "72",
    change: "-5.2%",
    description: "since last week",
  },
  {
    title: "High Risk Alerts",
    value: "16",
    change: "+3",
    description: "in the last 24 hours",
  },
];

export const incidentsByType = [
  { name: "Phishing", value: 400, fill: "var(--color-phishing)" },
  { name: "Malware", value: 300, fill: "var(--color-malware)" },
  { name: "Espionage", value: 150, fill: "var(--color-espionage)" },
  { name: "Fraud", value: 200, fill: "var(--color-fraud)" },
];
export const incidentsByTypeConfig = {
  phishing: { label: "Phishing", color: "hsl(var(--chart-1))" },
  malware: { label: "Malware", color: "hsl(var(--chart-2))" },
  espionage: { label: "Espionage", color: "hsl(var(--chart-3))" },
  fraud: { label: "Fraud", color: "hsl(var(--chart-4))" },
};

export const casesByPriority = [
  { priority: "Critical", cases: 25, fill: "var(--color-critical)" },
  { priority: "High", cases: 58, fill: "var(--color-high)" },
  { priority: "Medium", cases: 120, fill: "var(--color-medium)" },
  { priority: "Low", cases: 250, fill: "var(--color-low)" },
];
export const casesByPriorityConfig = {
  critical: { label: "Critical", color: "hsl(var(--destructive))" },
  high: { label: "High", color: "hsl(var(--chart-1))" },
  medium: { label: "Medium", color: "hsl(var(--chart-4))" },
  low: { label: "Low", color: "hsl(var(--chart-2))" },
};

export const incidentTrends = [
  { month: "Jan", incidents: 65 },
  { month: "Feb", incidents: 59 },
  { month: "Mar", incidents: 80 },
  { month: "Apr", incidents: 81 },
  { month: "May", incidents: 56 },
  { month: "Jun", incidents: 55 },
  { month: "Jul", incidents: 40 },
  { month: "Aug", incidents: 62 },
  { month: "Sep", incidents: 78 },
  { month: "Oct", incidents: 92 },
  { month: "Nov", incidents: 105 },
  { month: "Dec", incidents: 95 },
];
export const incidentTrendsConfig = {
  incidents: { label: "Incidents", color: "hsl(var(--accent))" },
};

export const latestIncidents = [
  {
    id: "INC-0834",
    status: "Open",
    type: "Phishing",
    priority: "High",
    assignedTo: "C. Vance",
    lastUpdate: "2h ago",
  },
  {
    id: "INC-0833",
    status: "Closed",
    type: "Malware",
    priority: "Critical",
    assignedTo: "A. Sterling",
    lastUpdate: "8h ago",
  },
  {
    id: "INC-0832",
    status: "In Progress",
    type: "Fraud",
    priority: "Medium",
    assignedTo: "J. Archer",
    lastUpdate: "1d ago",
  },
  {
    id: "INC-0831",
    status: "Open",
    type: "Espionage",
    priority: "High",
    assignedTo: "L. Kane",
    lastUpdate: "2d ago",
  },
  {
    id: "INC-0830",
    status: "Closed",
    type: "Phishing",
    priority: "Low",
    assignedTo: "M. Gray",
    lastUpdate: "3d ago",
  },
];

export const activeAlerts = [
    {
        id: "ALERT-1129",
        risk: "Critical",
        description: "Unusual outbound traffic detected from server SRV-D-301.",
        mitigation: "Pending",
        timestamp: "2m ago"
    },
    {
        id: "ALERT-1128",
        risk: "High",
        description: "Multiple failed login attempts on admin account 'd_ops_admin'.",
        mitigation: "Account Locked",
        timestamp: "15m ago"
    },
    {
        id: "ALERT-1127",
        risk: "Medium",
        description: "New external device connected to 'DEV-NETWORK-EAST'.",
        mitigation: "Auto-quarantined",
        timestamp: "45m ago"
    },
     {
        id: "ALERT-1126",
        risk: "Low",
        description: "Port scan detected from IP 123.45.67.89.",
        mitigation: "IP Blocked",
        timestamp: "1h ago"
    }
]

import { Activity, TrendingUp, CheckCircle2, Server, Clock, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const kpiCards = [
  {
    title: 'Total Active Automations',
    value: '12',
    change: '+2 from last week',
    trend: 'up',
    icon: Activity,
    color: 'text-primary',
  },
  {
    title: 'Automations Run Today',
    value: '47',
    change: '+15% vs yesterday',
    trend: 'up',
    icon: Zap,
    color: 'text-blue-500',
  },
  {
    title: 'Success Rate',
    value: '98.5%',
    change: '+0.3% this week',
    trend: 'up',
    icon: CheckCircle2,
    color: 'text-green-500',
  },
  {
    title: 'Active Servers',
    value: '8/10',
    change: '2 in maintenance',
    trend: 'neutral',
    icon: Server,
    color: 'text-orange-500',
  },
];

const recentActivities = [
  {
    title: 'Interactions DIY Automation',
    description: 'CRQ-2025-001 completed successfully',
    time: '5 minutes ago',
    status: 'success',
  },
  {
    title: 'Monthly User Reviews',
    description: 'Report generated and emails sent',
    time: '1 hour ago',
    status: 'success',
  },
  {
    title: 'Server Health Check',
    description: 'PROD-SERVER-01 responded normally',
    time: '2 hours ago',
    status: 'success',
  },
  {
    title: 'Bulk Orders Updates',
    description: 'Failed: Invalid data format',
    time: '3 hours ago',
    status: 'error',
  },
];

const quickActions = [
  { label: 'New Interaction', path: '/automations/interactions-diy', icon: Activity },
  { label: 'Check Servers', path: '/servers', icon: Server },
  { label: 'View Reports', path: '/automations/monthly-reviews', icon: Clock },
  { label: 'Health Check', path: '/automations/health-checks', icon: CheckCircle2 },
];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.title} className="transition-all duration-200 hover:shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                <Icon className={`h-5 w-5 ${kpi.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{kpi.value}</div>
                <p className={`text-xs flex items-center gap-1 mt-1 ${
                  kpi.trend === 'up' ? 'text-green-600' : 'text-muted-foreground'
                }`}>
                  {kpi.trend === 'up' && <TrendingUp className="h-3 w-3" />}
                  {kpi.change}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-accent transition-colors"
                >
                  <div className={`h-2 w-2 rounded-full mt-2 ${
                    activity.status === 'success' ? 'bg-green-500' : 'bg-red-500'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{activity.title}</p>
                    <p className="text-xs text-muted-foreground">{activity.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Button
                    key={action.label}
                    variant="outline"
                    className="w-full justify-start gap-3 h-auto py-3"
                    onClick={() => window.location.href = action.path}
                  >
                    <Icon className="h-5 w-5 text-primary" />
                    <span className="font-medium">{action.label}</span>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Health Status */}
      <Card>
        <CardHeader>
          <CardTitle>System Health Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Database</span>
                <span className="h-2 w-2 rounded-full bg-green-500" />
              </div>
              <p className="text-xs text-muted-foreground">All connections healthy</p>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Siebel API</span>
                <span className="h-2 w-2 rounded-full bg-green-500" />
              </div>
              <p className="text-xs text-muted-foreground">Response time: 124ms</p>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Automation Services</span>
                <span className="h-2 w-2 rounded-full bg-green-500" />
              </div>
              <p className="text-xs text-muted-foreground">All services operational</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

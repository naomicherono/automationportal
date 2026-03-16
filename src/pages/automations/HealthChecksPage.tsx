import { useState } from 'react';
import { CheckCircle2, XCircle, AlertCircle, Phone, Mail, Calendar as CalendarIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';

const healthChecks = [
  {
    name: 'Database Connection',
    status: 'healthy',
    lastChecked: '2 minutes ago',
    responseTime: '45ms',
    details: 'All database connections are active and responsive',
  },
  {
    name: 'Siebel Application URL',
    status: 'healthy',
    lastChecked: '1 minute ago',
    responseTime: '124ms',
    details: 'https://siebel.safaricom.co.ke responding normally',
  },
  {
    name: 'API Gateway',
    status: 'warning',
    lastChecked: '30 seconds ago',
    responseTime: '450ms',
    details: 'Response time above threshold (300ms)',
  },
  {
    name: 'Email Service',
    status: 'healthy',
    lastChecked: '5 minutes ago',
    responseTime: '89ms',
    details: 'SMTP connection active, queue empty',
  },
  {
    name: 'File Storage',
    status: 'healthy',
    lastChecked: '3 minutes ago',
    responseTime: '23ms',
    details: 'Storage capacity at 62%, all mounts accessible',
  },
  {
    name: 'Backup Service',
    status: 'error',
    lastChecked: '10 minutes ago',
    responseTime: 'N/A',
    details: 'Last backup failed - connection timeout',
  },
];

const onCallSchedule = [
  {
    name: 'Naomi Cherono',
    role: 'Senior Engineer',
    phone: '+254 712 345 678',
    email: 'ncherono@safaricom.co.ke',
    startDate: '2025-01-15',
    endDate: '2025-01-21',
    isCurrent: true,
  },
  {
    name: 'Amos Kimutai',
    role: 'DevOps Engineer',
    phone: '+254 723 456 789',
    email: 'jane.smith@safaricom.co.ke',
    startDate: '2025-01-22',
    endDate: '2025-01-28',
    isCurrent: false,
  },
  {
    name: 'Francis',
    role: 'System Administrator',
    phone: '+254 734 567 890',
    email: 'mike.johnson@safaricom.co.ke',
    startDate: '2025-01-29',
    endDate: '2025-02-04',
    isCurrent: false,
  },
];

export function HealthChecksPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any; label: string }> = {
      healthy: { variant: 'default', label: 'Healthy' },
      warning: { variant: 'secondary', label: 'Warning' },
      error: { variant: 'destructive', label: 'Error' },
    };
    const config = variants[status] || variants.healthy;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const currentOnCall = onCallSchedule.find((person) => person.isCurrent);

  return (
    <div className="space-y-6">
      {/* Current On-Call Person */}
      <Card className="border-primary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5" />
            Currently On Call
          </CardTitle>
        </CardHeader>
        <CardContent>
          {currentOnCall && (
            <div className="flex items-start justify-between">
              <div className="space-y-3">
                <div>
                  <h3 className="text-lg font-semibold">{currentOnCall.name}</h3>
                  <p className="text-sm text-muted-foreground">{currentOnCall.role}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <a href={`tel:${currentOnCall.phone}`} className="hover:text-primary">
                      {currentOnCall.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <a href={`mailto:${currentOnCall.email}`} className="hover:text-primary">
                      {currentOnCall.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarIcon className="h-4 w-4" />
                    <span>
                      {currentOnCall.startDate} to {currentOnCall.endDate}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Phone className="h-4 w-4 mr-2" />
                  Call
                </Button>
                <Button variant="outline" size="sm">
                  <Mail className="h-4 w-4 mr-2" />
                  Email
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Health Checks */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>System Health Checks</CardTitle>
                <Button variant="outline" size="sm">
                  Run All Checks
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {healthChecks.map((check) => (
                <div
                  key={check.name}
                  className="flex items-start gap-4 p-4 border rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="mt-0.5">{getStatusIcon(check.status)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-semibold">{check.name}</h4>
                      {getStatusBadge(check.status)}
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">
                      {check.details}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>Last checked: {check.lastChecked}</span>
                      {check.responseTime !== 'N/A' && (
                        <span>Response: {check.responseTime}</span>
                      )}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    Recheck
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* On-Call Rota Calendar */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>On-Call Calendar</CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Upcoming Schedule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {onCallSchedule.map((person) => (
                <div
                  key={person.email}
                  className={`p-3 border rounded-lg ${
                    person.isCurrent ? 'bg-primary/5 border-primary' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-semibold">{person.name}</h4>
                    {person.isCurrent && (
                      <Badge variant="default" className="text-xs">
                        Current
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">
                    {person.role}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {person.startDate} - {person.endDate}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

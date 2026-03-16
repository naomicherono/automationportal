import { useState } from 'react';
import { Server, Terminal, Info, RefreshCw, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const serversData = [
  {
    id: 1,
    name: 'PROD-SERVER-01',
    ip: '192.168.1.101',
    environment: 'PROD',
    status: 'online',
    location: 'Nairobi DC1',
    lastChecked: '1 min ago',
    cpu: '45%',
    memory: '62%',
    uptime: '45 days',
    logs: [
      { time: '14:32:15', level: 'INFO', message: 'Application started successfully' },
      { time: '14:31:02', level: 'INFO', message: 'Database connection established' },
      { time: '14:30:45', level: 'WARN', message: 'High memory usage detected: 78%' },
      { time: '14:29:12', level: 'INFO', message: 'Backup completed successfully' },
    ],
  },
  {
    id: 2,
    name: 'UAT-SERVER-01',
    ip: '192.168.1.201',
    environment: 'UAT',
    status: 'online',
    location: 'Nairobi DC2',
    lastChecked: '2 min ago',
    cpu: '23%',
    memory: '41%',
    uptime: '12 days',
    logs: [
      { time: '14:35:22', level: 'INFO', message: 'Test automation running' },
      { time: '14:34:11', level: 'INFO', message: 'API health check passed' },
    ],
  },
  {
    id: 3,
    name: 'DEV-SERVER-01',
    ip: '192.168.1.301',
    environment: 'DEV',
    status: 'restarting',
    location: 'Nairobi DC1',
    lastChecked: '5 min ago',
    cpu: 'N/A',
    memory: 'N/A',
    uptime: 'Restarting...',
    logs: [
      { time: '14:30:00', level: 'WARN', message: 'Server restart initiated' },
      { time: '14:29:45', level: 'INFO', message: 'Shutdown in progress...' },
    ],
  },
  {
    id: 4,
    name: 'PROD-SERVER-02',
    ip: '192.168.1.102',
    environment: 'PROD',
    status: 'maintenance',
    location: 'Mombasa DC1',
    lastChecked: '30 min ago',
    cpu: 'N/A',
    memory: 'N/A',
    uptime: 'Maintenance',
    logs: [
      { time: '13:00:00', level: 'INFO', message: 'Scheduled maintenance started' },
    ],
  },
];

export function ServersPage() {
  const [filterEnv, setFilterEnv] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedServer, setExpandedServer] = useState<number | null>(null);
  const [selectedServer, setSelectedServer] = useState<any>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  const filteredServers = serversData.filter((server) => {
    const matchesEnv = filterEnv === 'all' || server.environment === filterEnv;
    const matchesStatus = filterStatus === 'all' || server.status === filterStatus;
    const matchesSearch =
      server.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      server.ip.includes(searchQuery);
    return matchesEnv && matchesStatus && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      online: 'bg-green-500',
      offline: 'bg-red-500',
      restarting: 'bg-yellow-500',
      maintenance: 'bg-blue-500',
    };
    return colors[status] || 'bg-gray-500';
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      online: 'default',
      offline: 'destructive',
      restarting: 'secondary',
      maintenance: 'outline',
    };
    return (
      <Badge variant={variants[status] || 'outline'} className="capitalize">
        {status}
      </Badge>
    );
  };

  const getLogLevelColor = (level: string) => {
    const colors: Record<string, string> = {
      INFO: 'text-blue-400',
      WARN: 'text-yellow-400',
      ERROR: 'text-red-400',
    };
    return colors[level] || 'text-gray-400';
  };

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <Card>
        <CardHeader>
          <CardTitle>Server Monitoring</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Select value={filterEnv} onValueChange={setFilterEnv}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Environments</SelectItem>
                <SelectItem value="PROD">Production</SelectItem>
                <SelectItem value="UAT">UAT</SelectItem>
                <SelectItem value="DEV">Development</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="online">Online</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
                <SelectItem value="restarting">Restarting</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>

            <Input
              placeholder="Search by IP or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 max-w-xs"
            />

            <Button variant="outline" className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Server Cards */}
      <div className="space-y-4">
        {filteredServers.map((server) => (
          <Card key={server.id} className="overflow-hidden">
            <CardContent className="p-0">
              {/* Collapsed State */}
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`h-3 w-3 rounded-full ${getStatusColor(server.status)}`} />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold">{server.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                        <span>{server.ip}</span>
                        <span>•</span>
                        <span>{server.location}</span>
                        <span>•</span>
                        <Badge variant="outline" className="text-xs">
                          {server.environment}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    {server.status === 'online' && (
                      <div className="text-sm text-right">
                        <div className="text-muted-foreground">
                          CPU: <span className="font-medium text-foreground">{server.cpu}</span>
                        </div>
                        <div className="text-muted-foreground">
                          Memory: <span className="font-medium text-foreground">{server.memory}</span>
                        </div>
                      </div>
                    )}
                    {getStatusBadge(server.status)}
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setExpandedServer(expandedServer === server.id ? null : server.id)}
                      >
                        <Terminal className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedServer(server);
                          setIsDetailsModalOpen(true);
                        }}
                      >
                        <Info className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground mt-3">
                  Last checked: {server.lastChecked}
                </div>
              </div>

              {/* Expanded State - Logs */}
              {expandedServer === server.id && (
                <div className="border-t bg-slate-950 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-semibold text-white">Server Logs</h4>
                    <Button variant="ghost" size="sm" className="text-white hover:text-white">
                      <Download className="h-3 w-3 mr-2" />
                      Download
                    </Button>
                  </div>
                  <div className="font-mono text-xs space-y-1 max-h-64 overflow-y-auto">
                    {server.logs.map((log, index) => (
                      <div key={index} className="text-gray-300">
                        <span className="text-gray-500">[{log.time}]</span>{' '}
                        <span className={getLogLevelColor(log.level)}>[{log.level}]</span>{' '}
                        {log.message}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Server Details Modal */}
      <Dialog open={isDetailsModalOpen} onOpenChange={setIsDetailsModalOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Server className="h-5 w-5" />
              {selectedServer?.name}
            </DialogTitle>
          </DialogHeader>
          {selectedServer && (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">IP Address</p>
                  <p className="text-sm font-semibold">{selectedServer.ip}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Environment</p>
                  <Badge variant="outline">{selectedServer.environment}</Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Status</p>
                  {getStatusBadge(selectedServer.status)}
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Location</p>
                  <p className="text-sm font-semibold">{selectedServer.location}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Uptime</p>
                  <p className="text-sm font-semibold">{selectedServer.uptime}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Last Checked</p>
                  <p className="text-sm font-semibold">{selectedServer.lastChecked}</p>
                </div>
              </div>

              {selectedServer.status === 'online' && (
                <div className="border-t pt-4">
                  <h4 className="text-sm font-semibold mb-3">Resource Usage</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 border rounded-lg">
                      <p className="text-sm text-muted-foreground">CPU Usage</p>
                      <p className="text-2xl font-bold">{selectedServer.cpu}</p>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <p className="text-sm text-muted-foreground">Memory Usage</p>
                      <p className="text-2xl font-bold">{selectedServer.memory}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1">
                  Restart Server
                </Button>
                <Button variant="outline" className="flex-1">
                  View Full Logs
                </Button>
                <Button variant="outline" className="flex-1">
                  Edit Config
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

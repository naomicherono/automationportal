import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  FolderKanban,
  Server,
  MessageSquare,
  Settings,
  LogOut,
  ChevronDown,
  ChevronRight,
  FileText,
  Calendar,
  Database,
  Users,
  Activity,
  AlertTriangle,
  Heart,
  BarChart3,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const automationItems = [
  { name: 'Interactions Stats', path: '/automations/interactions-stats', icon: BarChart3 },
  { name: 'Interactions DIY', path: '/automations/interactions-diy', icon: FileText },
  { name: 'Monthly User Reviews', path: '/automations/monthly-reviews', icon: Calendar },
  { name: 'Receipts', path: '/automations/receipts', icon: Calendar },
  { name: 'CRQs & Incidents', path: '/automations/crqs-incidents', icon: AlertTriangle },
  { name: 'Health Checks', path: '/automations/health-checks', icon: Heart },
  { name: 'Bulk Orders Updates', path: '/automations/bulk-updates', icon: Users },
  { name: 'Service Request Automation', path: '/automations/service-requests', icon: Activity },
];

export function AppSidebar() {
  const location = useLocation();
  const [isAutomationsExpanded, setIsAutomationsExpanded] = useState(true);

  const isActive = (path: string) => location.pathname === path;
  const isAutomationActive = () => location.pathname.startsWith('/automations');

  return (
    <aside className="w-64 h-screen flex flex-col bg-card border-r border-border">
      {/* Logo */}
      <div className="h-16 border-b border-border flex items-center justify-center px-6">
        <img
          src="https://www.safaricom.co.ke/images/SAF-MAIN-LOGO.png"
          alt="Safaricom"
          className="h-8 object-contain"
        />
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {/* Dashboard */}
        <Link
          to="/"
          className={cn(
            'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
            isActive('/')
              ? 'bg-primary text-primary-foreground'
              : 'text-foreground hover:bg-accent hover:text-accent-foreground'
          )}
        >
          <Home className="h-5 w-5" />
          <span>Dashboard</span>
        </Link>

        {/* Automations */}
        <div>
          <button
            onClick={() => setIsAutomationsExpanded(!isAutomationsExpanded)}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
              isAutomationActive()
                ? 'bg-accent text-accent-foreground'
                : 'text-foreground hover:bg-accent hover:text-accent-foreground'
            )}
          >
            <FolderKanban className="h-5 w-5" />
            <span className="flex-1 text-left">Automations</span>
            {isAutomationsExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>

          {isAutomationsExpanded && (
            <div className="ml-4 mt-1 space-y-1 border-l border-border pl-4">
              {automationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                      isActive(item.path)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Servers */}
        <Link
          to="/servers"
          className={cn(
            'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
            isActive('/servers')
              ? 'bg-primary text-primary-foreground'
              : 'text-foreground hover:bg-accent hover:text-accent-foreground'
          )}
        >
          <Server className="h-5 w-5" />
          <span>Servers</span>
        </Link>

        {/* Chat & Support */}
        <Link
          to="/support"
          className={cn(
            'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
            isActive('/support')
              ? 'bg-primary text-primary-foreground'
              : 'text-foreground hover:bg-accent hover:text-accent-foreground'
          )}
        >
          <MessageSquare className="h-5 w-5" />
          <span>Chat & Support</span>
        </Link>

        {/* Settings */}
        <Link
          to="/settings"
          className={cn(
            'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
            isActive('/settings')
              ? 'bg-primary text-primary-foreground'
              : 'text-foreground hover:bg-accent hover:text-accent-foreground'
          )}
        >
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </Link>
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-border">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
          <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold">
            JD
          </div>
          <div className="flex-1 text-left">
            <div className="font-medium">Naomi Cherono</div>
            <div className="text-xs text-muted-foreground">Administrator</div>
          </div>
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}

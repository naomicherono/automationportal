import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { DashboardPage } from './pages/DashboardPage';
import InteractionsStatsPage from './pages/automations/InteractionsStatsPage';
import { InteractionsDIYPage } from './pages/automations/InteractionsDIYPage';
import { MonthlyReviewsPage } from './pages/automations/MonthlyReviewsPage';
import { CRQsIncidentsPage } from './pages/automations/CRQsIncidentsPage';
import { HealthChecksPage } from './pages/automations/HealthChecksPage';
import { OtherAutomationsPage } from './pages/automations/OtherAutomationsPage';
import { ServersPage } from './pages/ServersPage';
import { SupportPage } from './pages/SupportPage';
import { SettingsPage } from './pages/SettingsPage';
import { Toaster } from '@/components/ui/sonner';
import ReceiptsPage from './pages/automations/ReceiptsPage';

function App() {
  // For now, we'll skip auth and go straight to dashboard
  // In production, check auth state and redirect accordingly
  const isAuthenticated = true; // TODO: Implement real auth

  return (
    <BrowserRouter>
      <Toaster />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            isAuthenticated ? <DashboardLayout /> : <Navigate to="/login" replace />
          }
        >
          <Route index element={<DashboardPage />} />
          <Route
            path="automations/interactions-stats"
            element={<InteractionsStatsPage />}
          />
          <Route
            path="automations/interactions-diy"
            element={<InteractionsDIYPage />}
          />
          <Route
            path="automations/monthly-reviews"
            element={<MonthlyReviewsPage />}
          />
          <Route
            path="automations/crqs-incidents"
            element={<CRQsIncidentsPage />}
          />
          <Route
            path="automations/health-checks"
            element={<HealthChecksPage />}
          />

          <Route
            path="automations/receipts"
            element={<ReceiptsPage />}
          />
         
          <Route
            path="automations/bulk-updates"
            element={
              <OtherAutomationsPage
                title="Bulk Orders Updates"
                description="Mass update customer accounts based on Excel input"
              />
            }
          />
          <Route
            path="automations/service-requests"
            element={
              <OtherAutomationsPage
                title="Service Request Automation"
                description="Auto-create and update service requests in Siebel"
              />
            }
          />
          <Route path="servers" element={<ServersPage />} />
          <Route path="support" element={<SupportPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App; 
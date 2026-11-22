import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import HomePage from '@/pages/HomePage';
import NotFoundPage from '@/pages/NotFoundPage';
import { RouteError } from '@/components/layout/RouteError';

// Route-level code splitting keeps the first load small on slow connections.
const AssistantPage = lazy(() => import('@/pages/AssistantPage'));
const LearnPage = lazy(() => import('@/pages/LearnPage'));
const ModulePage = lazy(() => import('@/pages/ModulePage'));
const LessonPage = lazy(() => import('@/pages/LessonPage'));
const SafeHubPage = lazy(() => import('@/pages/safety/SafeHubPage'));
const MessageCheckerPage = lazy(() => import('@/pages/safety/MessageCheckerPage'));
const ScamListPage = lazy(() => import('@/pages/safety/ScamsPage').then((m) => ({ default: m.ScamListPage })));
const ScamDetailPage = lazy(() => import('@/pages/safety/ScamsPage').then((m) => ({ default: m.ScamDetailPage })));
const SimulatorPage = lazy(() => import('@/pages/safety/SimulatorPage'));
const EmergencyPage = lazy(() => import('@/pages/safety/EmergencyPage'));
const HelpPage = lazy(() => import('@/pages/HelpPage'));
const ProgressPage = lazy(() => import('@/pages/ProgressPage'));
const SettingsPage = lazy(() => import('@/pages/SettingsPage'));
const VolunteerPage = lazy(() => import('@/pages/VolunteerPage'));
const AdminPage = lazy(() => import('@/pages/AdminPage'));
const StaffLoginPage = lazy(() => import('@/pages/StaffLoginPage'));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'));
const DemoGuidePage = lazy(() => import('@/pages/DemoGuidePage'));
const PracticeListPage = lazy(() => import('@/pages/PracticePage').then((m) => ({ default: m.PracticeListPage })));
const PracticeRunPage = lazy(() => import('@/pages/PracticePage'));
const PathPage = lazy(() => import('@/pages/PathPage'));
const PathStartPage = lazy(() => import('@/pages/PathPage').then((m) => ({ default: m.PathStartPage })));

function PageFallback() {
  return <div className="h-40 animate-pulse rounded-lg bg-sand/60" aria-hidden />;
}

const s = (el: React.ReactNode) => <Suspense fallback={<PageFallback />}>{el}</Suspense>;

const router = createBrowserRouter([
  {
    element: <AppShell />,
    errorElement: <RouteError />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/ask', element: s(<AssistantPage />) },
      { path: '/learn', element: s(<LearnPage />) },
      { path: '/learn/:moduleId', element: s(<ModulePage />) },
      { path: '/lesson/:lessonId', element: s(<LessonPage />) },
      { path: '/safe', element: s(<SafeHubPage />) },
      { path: '/safe/check', element: s(<MessageCheckerPage />) },
      { path: '/safe/scams', element: s(<ScamListPage />) },
      { path: '/safe/scams/:scamId', element: s(<ScamDetailPage />) },
      { path: '/safe/simulator', element: s(<SimulatorPage />) },
      { path: '/safe/emergency', element: s(<EmergencyPage />) },
      { path: '/help', element: s(<HelpPage />) },
      { path: '/progress', element: s(<ProgressPage />) },
      { path: '/settings', element: s(<SettingsPage />) },
      { path: '/volunteer', element: s(<VolunteerPage />) },
      { path: '/admin', element: s(<AdminPage />) },
      { path: '/staff-login', element: s(<StaffLoginPage />) },
      { path: '/privacy', element: s(<PrivacyPage />) },
      { path: '/demo', element: s(<DemoGuidePage />) },
      { path: '/practice', element: s(<PracticeListPage />) },
      { path: '/path', element: s(<PathPage />) },
      { path: '/path/start', element: s(<PathStartPage />) },
      { path: '/practice/:simId', element: s(<PracticeRunPage />) },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}

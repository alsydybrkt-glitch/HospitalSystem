import { useState, lazy, Suspense } from 'react';
import { DarkModeProvider } from '../contexts/DarkModeContext';
import { RoleProvider, useRole, UserRole } from '../contexts/RoleContext';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/auth/LoginPage';
import { SignUpPage } from './components/auth/SignUpPage';

// Lazy Load Dashboards
const AdminDashboard = lazy(() => import('./components/dashboards/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const DoctorDashboard = lazy(() => import('./components/dashboards/DoctorDashboard').then(m => ({ default: m.DoctorDashboard })));
const PatientDashboard = lazy(() => import('./components/dashboards/PatientDashboard').then(m => ({ default: m.PatientDashboard })));

// Lazy Load Components
const AIAssistant = lazy(() => import('./components/AIAssistant').then(m => ({ default: m.AIAssistant })));
const AppointmentBooking = lazy(() => import('./components/AppointmentBooking').then(m => ({ default: m.AppointmentBooking })));
const UpcomingAppointments = lazy(() => import('./components/UpcomingAppointments').then(m => ({ default: m.UpcomingAppointments })));
const Telemedicine = lazy(() => import('./components/Telemedicine').then(m => ({ default: m.Telemedicine })));
const DoctorsList = lazy(() => import('./components/DoctorsList').then(m => ({ default: m.DoctorsList })));
const HealthMetrics = lazy(() => import('./components/HealthMetrics').then(m => ({ default: m.HealthMetrics })));
const MedicalRecords = lazy(() => import('./components/MedicalRecords').then(m => ({ default: m.MedicalRecords })));
const Prescriptions = lazy(() => import('./components/Prescriptions').then(m => ({ default: m.Prescriptions })));
const LabResults = lazy(() => import('./components/LabResults').then(m => ({ default: m.LabResults })));
const MedicationReminders = lazy(() => import('./components/MedicationReminders').then(m => ({ default: m.MedicationReminders })));
const FamilyMembers = lazy(() => import('./components/FamilyMembers').then(m => ({ default: m.FamilyMembers })));
const EmergencyContacts = lazy(() => import('./components/EmergencyContacts').then(m => ({ default: m.EmergencyContacts })));
const Notifications = lazy(() => import('./components/Notifications').then(m => ({ default: m.Notifications })));
const UserProfile = lazy(() => import('./components/UserProfile').then(m => ({ default: m.UserProfile })));

// Lazy Load Admin Components
const DoctorsManagement = lazy(() => import('./components/admin/DoctorsManagement').then(m => ({ default: m.DoctorsManagement })));
const PatientsManagement = lazy(() => import('./components/admin/PatientsManagement').then(m => ({ default: m.PatientsManagement })));
const UsersManagement = lazy(() => import('./components/admin/UsersManagement').then(m => ({ default: m.UsersManagement })));
const Statistics = lazy(() => import('./components/admin/Statistics').then(m => ({ default: m.Statistics })));
const Reports = lazy(() => import('./components/admin/Reports').then(m => ({ default: m.Reports })));
const Invoices = lazy(() => import('./components/admin/Invoices').then(m => ({ default: m.Invoices })));
const Activities = lazy(() => import('./components/admin/Activities').then(m => ({ default: m.Activities })));
const Payments = lazy(() => import('./components/admin/Payments').then(m => ({ default: m.Payments })));
const Messages = lazy(() => import('./components/admin/Messages').then(m => ({ default: m.Messages })));
const Complaints = lazy(() => import('./components/admin/Complaints').then(m => ({ default: m.Complaints })));

// Lazy Load Settings
const Settings = lazy(() => import('./components/Settings').then(m => ({ default: m.Settings })));

// Loading component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

function AppContent() {
  const { isAuthenticated, login, role } = useRole();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showLanding, setShowLanding] = useState(true);
  const [showSignUp, setShowSignUp] = useState(false);

  const renderDashboard = () => {
    switch (role) {
      case 'admin':
        return <AdminDashboard />;
      case 'doctor':
        return <DoctorDashboard />;
      case 'patient':
      default:
        return <PatientDashboard />;
    }
  };

  const renderContent = () => {
    // Dashboard
    if (activeTab === 'dashboard') {
      return renderDashboard();
    }

    // Common Pages
    switch (activeTab) {
      case 'ai':
        return <AIAssistant />;
      case 'booking':
        return <AppointmentBooking />;
      case 'appointments':
        return <UpcomingAppointments />;
      case 'telemedicine':
        return <Telemedicine />;
      case 'health':
        return <HealthMetrics />;
      case 'records':
        return <MedicalRecords />;
      case 'prescriptions':
        return <Prescriptions />;
      case 'lab':
        return <LabResults />;
      case 'reminders':
        return <MedicationReminders />;
      case 'family':
        return <FamilyMembers />;
      case 'emergency':
        return <EmergencyContacts />;
      case 'notifications':
        return <Notifications />;
      case 'profile':
        return <UserProfile />;
      case 'settings':
        return <Settings />;

      // Admin-specific pages
      case 'doctors':
        return role === 'admin' ? <DoctorsManagement /> : <DoctorsList />;
      case 'patients':
        return <PatientsManagement />;
      case 'users':
        return <UsersManagement />;
      case 'statistics':
        return <Statistics />;
      case 'reports':
        return <Reports />;
      case 'invoices':
        return <Invoices />;
      case 'activities':
        return <Activities />;
      case 'payments':
        return <Payments />;
      case 'messages':
        return <Messages />;
      case 'complaints':
        return <Complaints />;

      default:
        return renderDashboard();
    }
  };

  // Show Landing Page
  if (!isAuthenticated && showLanding) {
    return (
      <LandingPage
        onGetStarted={() => {
          setShowLanding(false);
          setShowSignUp(false);
        }}
        onNavigate={() => setShowLanding(false)}
      />
    );
  }

  // Show Sign Up Page
  if (!isAuthenticated && showSignUp) {
    return (
      <SignUpPage
        onSignUp={(selectedRole: UserRole) => {
          login(selectedRole);
          setActiveTab('dashboard');
          setShowSignUp(false);
        }}
        onBackToLogin={() => setShowSignUp(false)}
        onBackToLanding={() => {
          setShowSignUp(false);
          setShowLanding(true);
        }}
      />
    );
  }

  // Show Login Page
  if (!isAuthenticated) {
    return (
      <LoginPage
        onLogin={(selectedRole: UserRole) => {
          login(selectedRole);
          setActiveTab('dashboard');
        }}
        onCreateAccount={() => {
          setShowSignUp(true);
          setShowLanding(false);
        }}
        onBackToLanding={() => {
          setShowLanding(true);
        }}
      />
    );
  }

  // Show Dashboard with Layout
  return (
    <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
      <Suspense fallback={<LoadingSpinner />}>
        {renderContent()}
      </Suspense>
    </DashboardLayout>
  );
}

export default function App() {
  return (
    <DarkModeProvider>
      <RoleProvider>
        <AppContent />
      </RoleProvider>
    </DarkModeProvider>
  );
}

import { useState, createContext, useContext, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Appointments from './pages/Appointments';
import Patients from './pages/Patients';
import Doctors from './pages/Doctors';
import Departments from './pages/Departments';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';
import './App.css';

// Auth Context
const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

// Theme & Language Context
const ThemeContext = createContext(null);
export const useTheme = () => useContext(ThemeContext);

// Translations
const translations = {
    en: {
        dashboard: 'Dashboard', appointments: 'Appointments', patients: 'Patients', doctors: 'Doctors',
        departments: 'Departments', analytics: 'Analytics', settings: 'Settings', search: 'Search...',
        mainMenu: 'MAIN MENU', settingsLabel: 'SETTINGS', logout: 'Logout',
        newAppointment: 'New Appointment', newPatient: 'New Patient', addDoctor: 'Add Doctor',
        save: 'Save Changes', cancel: 'Cancel', delete: 'Delete', edit: 'Edit', view: 'View',
        profile: 'Profile', notifications: 'Notifications', security: 'Security', appearance: 'Appearance',
        theme: 'Theme', language: 'Language', lightMode: 'Light Mode', darkMode: 'Dark Mode',
        today: 'Today', pending: 'Pending', confirmed: 'Confirmed', completed: 'Completed',
        cancelled: 'Cancelled', all: 'All', active: 'Active', total: 'Total',
        totalPatients: 'Total Patients', totalRevenue: 'Total Revenue', totalDoctors: 'Total Doctors',
        todayAppointments: 'Today\'s Appointments', patient: 'Patient', doctor: 'Doctor', department: 'Department',
        dateTime: 'Date & Time', status: 'Status', actions: 'Actions', contact: 'Contact',
        lastVisit: 'Last Visit', date: 'Date', time: 'Time', type: 'Type', priority: 'Priority'
    },
    es: {
        dashboard: 'Panel', appointments: 'Citas', patients: 'Pacientes', doctors: 'Doctores',
        departments: 'Departamentos', analytics: 'Análisis', settings: 'Configuración', search: 'Buscar...',
        mainMenu: 'MENÚ PRINCIPAL', settingsLabel: 'CONFIGURACIÓN', logout: 'Cerrar sesión',
        newAppointment: 'Nueva Cita', newPatient: 'Nuevo Paciente', addDoctor: 'Agregar Doctor',
        save: 'Guardar', cancel: 'Cancelar', delete: 'Eliminar', edit: 'Editar', view: 'Ver',
        profile: 'Perfil', notifications: 'Notificaciones', security: 'Seguridad', appearance: 'Apariencia',
        theme: 'Tema', language: 'Idioma', lightMode: 'Modo Claro', darkMode: 'Modo Oscuro',
        today: 'Hoy', pending: 'Pendiente', confirmed: 'Confirmado', completed: 'Completado',
        cancelled: 'Cancelado', all: 'Todos', active: 'Activo', total: 'Total',
        totalPatients: 'Total de Pacientes', totalRevenue: 'Ingresos Totales', totalDoctors: 'Total de Doctores',
        todayAppointments: 'Citas de Hoy', patient: 'Paciente', doctor: 'Doctor', department: 'Departamento',
        dateTime: 'Fecha y Hora', status: 'Estado', actions: 'Acciones', contact: 'Contacto',
        lastVisit: 'Última Visita', date: 'Fecha', time: 'Hora', type: 'Tipo', priority: 'Prioridad'
    }
};

// Protected Route Component
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <div className="loading-screen">
                <div className="loading-spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
    // Auth State
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Theme State
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
    const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'en');

    // Check authentication on mount
    useEffect(() => {
        const token = localStorage.getItem('token');
        const savedUser = localStorage.getItem('user');

        if (token && savedUser) {
            setIsAuthenticated(true);
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    // Apply theme
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    // Save language
    useEffect(() => {
        localStorage.setItem('language', language);
    }, [language]);

    // Auth functions
    const login = async (email, password) => {
        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Login failed');
            }

            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            setUser(data.user);
            setIsAuthenticated(true);
            return { success: true };
        } catch (error) {
            // Demo mode - allow login with demo credentials
            if (email === 'admin@medicare.com' && password === 'admin123') {
                const demoUser = { id: '1', firstName: 'Admin', lastName: 'User', email, role: 'admin' };
                localStorage.setItem('token', 'demo-token');
                localStorage.setItem('user', JSON.stringify(demoUser));
                setUser(demoUser);
                setIsAuthenticated(true);
                return { success: true };
            }
            return { success: false, error: error.message };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        setIsAuthenticated(false);
    };

    // Translation function
    const t = (key) => translations[language]?.[key] || translations.en[key] || key;

    const authValue = { isAuthenticated, user, login, logout, loading };
    const themeValue = { theme, setTheme, language, setLanguage, t };

    return (
        <AuthContext.Provider value={authValue}>
            <ThemeContext.Provider value={themeValue}>
                <Router>
                    <Routes>
                        <Route path="/login" element={
                            isAuthenticated ? <Navigate to="/" replace /> : <Login />
                        } />

                        <Route path="/" element={
                            <ProtectedRoute>
                                <Layout><Dashboard /></Layout>
                            </ProtectedRoute>
                        } />
                        <Route path="/appointments" element={
                            <ProtectedRoute>
                                <Layout><Appointments /></Layout>
                            </ProtectedRoute>
                        } />
                        <Route path="/patients" element={
                            <ProtectedRoute>
                                <Layout><Patients /></Layout>
                            </ProtectedRoute>
                        } />
                        <Route path="/doctors" element={
                            <ProtectedRoute>
                                <Layout><Doctors /></Layout>
                            </ProtectedRoute>
                        } />
                        <Route path="/departments" element={
                            <ProtectedRoute>
                                <Layout><Departments /></Layout>
                            </ProtectedRoute>
                        } />
                        <Route path="/analytics" element={
                            <ProtectedRoute>
                                <Layout><Analytics /></Layout>
                            </ProtectedRoute>
                        } />
                        <Route path="/settings" element={
                            <ProtectedRoute>
                                <Layout><Settings /></Layout>
                            </ProtectedRoute>
                        } />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </Router>
            </ThemeContext.Provider>
        </AuthContext.Provider>
    );
}

export default App;

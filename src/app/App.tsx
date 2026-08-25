import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ChatProvider } from '../features/chat/ChatProvider';
import { ThemeProvider } from '../features/theme/ThemeProvider';
import { AppShell } from './AppShell';

const Home = lazy(() => import('../pages/Home'));
const Work = lazy(() => import('../pages/Work'));
const WorkDetail = lazy(() => import('../pages/work/WorkDetail'));
const PrivProject = lazy(() => import('../pages/projects/PrivProject'));
const About = lazy(() => import('../pages/About'));
const Contact = lazy(() => import('../pages/Contact'));

function AppRoutes() {
    return (
        <Suspense fallback={null}>
            <Routes>
                {['/', '/en'].map((root) => (
                    <Route key={root} path={root} element={<AppShell />}>
                        <Route index element={<Home />} />
                        <Route path="work" element={<Work />} />
                        <Route path="work/:id" element={<WorkDetail />} />
                        <Route path="projects/priv" element={<PrivProject />} />
                        <Route path="about" element={<About />} />
                        <Route path="contact" element={<Contact />} />
                    </Route>
                ))}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Suspense>
    );
}

export default function App() {
    return (
        <ThemeProvider>
            <ChatProvider>
                <BrowserRouter>
                    <AppRoutes />
                </BrowserRouter>
            </ChatProvider>
        </ThemeProvider>
    );
}

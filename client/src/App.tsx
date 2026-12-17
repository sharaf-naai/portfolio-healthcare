import { lazy, Suspense } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Login from './pages/Login'
import Home from './pages/public/Home'
import About from './pages/public/About'
import Contact from './pages/public/Contact'
import Specialists from './pages/public/Specialists'
import Booking from './pages/public/Booking'
import Appointments from './pages/patient/Appointments'
import Profile from './pages/patient/Profile'
import Checkout from './pages/patient/Checkout'
import { useDemo } from './services/demo'

const Workspace = lazy(() => import('./layouts/Workspace'))

function PublicSite() {
  return <div className="site"><Navbar /><main><Outlet /></main><Footer /></div>
}

function PatientOnly() {
  const { session } = useDemo()
  const location = useLocation()
  return session?.role === 'patient' ? <Outlet /> : <Navigate replace to="/login" state={{from:location}} />
}

export default function App() {
  const { session } = useDemo()
  return <>
    <ToastContainer position="bottom-right" autoClose={2800} />
    <Suspense fallback={<p role="status">Loading…</p>}>
      <Routes>
        <Route element={<PublicSite />}>
          <Route index element={<Home />} />
          <Route path="specialists" element={<Specialists />} />
          <Route path="specialists/:id" element={<Booking />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="login" element={<Login key="login" role="patient" />} />
          <Route path="register" element={<Login key="register" role="patient" register />} />
          <Route element={<PatientOnly />}>
            <Route path="my-appointments" element={<Appointments />} />
            <Route path="profile" element={<Profile />} />
            <Route path="checkout/:id" element={<Checkout />} />
          </Route>
          <Route path="doctors/:speciality?" element={<Specialists />} />
          <Route path="appointment/:id" element={<Booking />} />
          <Route path="my-profile" element={<Navigate replace to="/profile" />} />
          <Route path="*" element={<h1>Page not found</h1>} />
        </Route>
        {(['admin','specialist'] as const).map(role =>
          <Route key={role} path={role + '/*'} element={
            session?.role === role ? <Workspace role={role} /> : <Login key={role} role={role} />
          } />)}
      </Routes>
    </Suspense>
  </>
}

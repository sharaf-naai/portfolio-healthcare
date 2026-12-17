import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'react-toastify/dist/ReactToastify.css'
import './styles/theme.css'
import './styles/site.css'
import './styles/staff.css'
import App from './App'

createRoot(document.getElementById('root')!).render(<BrowserRouter><App /></BrowserRouter>)

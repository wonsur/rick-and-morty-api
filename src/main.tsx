
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.tsx'
import Characters from './pages/Characters.tsx'

createRoot(document.getElementById('root')!).render(
    <Characters />,
)

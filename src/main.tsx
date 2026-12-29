import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/syne'
import './index.css'
import App from './App.tsx'
import Nav from './components/Nav/Nav.tsx'
import Footer from './components/Footer/Footer.tsx'

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<Nav />
		<App />
		<Footer />
	</StrictMode>,
)

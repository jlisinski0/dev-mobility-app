import { Outlet } from 'react-router'

import Footer from '../components/Footer/Footer'
import Nav from '../components/Nav/Nav'

export default function RootLayout() {
	return (
		<>
			<Nav />
			<Outlet />
			<Footer />
		</>
	)
}

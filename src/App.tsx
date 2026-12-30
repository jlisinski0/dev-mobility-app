import { createBrowserRouter, RouterProvider } from 'react-router'

import RootLayout from './pages/Root'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'

const router = createBrowserRouter([
	{
		path: '/',
		Component: RootLayout,
		children: [{ path: '/', Component: Home }],
	},
	{
		path: '/login',
		Component: Login,
	},
	{
		path: '/register',
		Component: Register,
	},
])

function App() {
	return <RouterProvider router={router} />
}

export default App

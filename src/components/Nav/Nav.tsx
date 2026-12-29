import NavLeft from './NavLeft'
import NavCenter from './NavCenter'
import NavRight from './NavRight'
import { useEffect, useState } from 'react'

export default function Nav() {
	const [scrolled, setScrolled] = useState(false)

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 5)
		onScroll()
		window.addEventListener('scroll', onScroll)

		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	return (
		<nav className={`fixed z-50 top-0 left-0 w-full h-16 ${scrolled ? 'bg-[#060607]' : 'bg-black'}`}>
			<div className='flex items-center h-full text-white px-5 max-w-200 mx-auto'>
				<div className='flex flex-1 justify-start'>
					<NavLeft />
				</div>
				<NavCenter />
				<div className='flex flex-1 justify-end'>
					<NavRight />
				</div>
			</div>
		</nav>
	)
}

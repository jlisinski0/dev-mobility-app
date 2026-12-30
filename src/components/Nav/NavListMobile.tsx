import NavList from './NavList'
import { Link } from 'react-router'

export default function NavListMobile() {
	return (
		<div className='fixed top-16 left-0 w-full border-b border-white/10 bg-[#060607]/90 text-white backdrop-blur-md transition-all duration-200 starting:-translate-y-2 starting:opacity-0 lg:hidden'>
			<div className='mx-auto max-w-200 px-10 py-3 '>
				<NavList className='divide-y divide-white/10 text-lg [&_a]:py-4' />

				<ul className='grid grid-cols-2 gap-3 border-t border-white/10 pt-5 pb-2 font-display font-bold'>
					<li>
						<Link to={'/login'} className='block rounded-lg border border-white/20 py-3 text-center font-bold transition-all duration-300 hover:border-accent hover:text-accent '>
							Zaloguj się
						</Link>
					</li>
					<li>
						<Link to={'/register'} className='block rounded-lg bg-accent py-3 text-center font-bold text-[#060607] transition-all duration-300 hover:brightness-110'>
							Zarejestruj się
						</Link>
					</li>
				</ul>
			</div>
		</div>
	)
}

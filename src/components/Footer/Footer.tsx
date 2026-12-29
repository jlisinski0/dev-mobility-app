export default function Footer() {
	return (
		<footer className='bg-black border-t border-white/10 text-white'>
			<div className='flex flex-col md:flex-row items-center justify-between gap-6 px-5 py-10 max-w-200 mx-auto text-center md:text-left'>
				<div>
					<p className='font-display font-extrabold text-xl uppercase'>
						Dev<span className='text-accent'>Mobility</span>
					</p>
					<p className='text-white/40 text-sm mt-1'>Trening dopasowany do Twojego dnia</p>
				</div>

				<nav className='flex gap-6 text-sm text-white/60'>
					<a href='#how' className='hover:text-accent transition-colors'>
						Jak to działa
					</a>
					<a href='https://github.com/jlisinski0' target='_blank' rel='noreferrer' className='hover:text-accent transition-colors'>
						GitHub
					</a>
				</nav>
			</div>

			<p className='border-t border-white/5 py-4 text-center text-xs text-white/30'>© {new Date().getFullYear()} DevMobility</p>
		</footer>
	)
}

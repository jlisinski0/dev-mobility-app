import Pointer from './Pointer'

export default function Header() {
	return (
		<>
			<header className='relative min-h-dvh bg-black flex items-center'>
				<div className='flex flex-col items-center gap-6 px-5 py-24 w-full max-w-200 mx-auto text-center'>
					<h1 className='font-display uppercase font-bold text-accent text-4xl md:text-5xl lg:text-6xl text-balance'>Trening dopasowany do Twojego dnia</h1>
					<p className='text-white/60 md:text-lg max-w-md text-balance'>Zaznacz, ile siedziałeś i co ostatnio trenowałeś. Dostaniesz plan na dziś.</p>

					<div className='grid md:grid-cols-2 gap-4 w-full max-w-xl text-left text-sm text-white'>
						<div className='border border-white/10 rounded-2xl p-5'>
							<p className='text-white/40 mb-3 font-display font-bold text-lg'>Twój dzień</p>
							<ul className='space-y-2 font-sans'>
								<li>6 h siedzenia</li>
								<li>Mało przerw</li>
								<li>Wczoraj: plecy</li>
							</ul>
						</div>
						<div className='border border-accent glow-border rounded-2xl p-5'>
							<p className='text-accent mb-3 font-display font-bold text-lg'>Plan na dziś</p>
							<ul className='space-y-2 font-display'>
								<li>
									<strong>Rozciąganie</strong>
								</li>
								<li>
									<strong>Trening góry</strong>
								</li>
								<li>
									<strong>Bez martwego ciągu</strong>
								</li>
							</ul>
						</div>
					</div>

					<a href='#how' className='border-accent border px-5 py-3 font-bold font-display rounded-2xl text-white text-sm hover:scale-105 duration-300 transition-transform'>
						Sprawdź jak to działa
					</a>
				</div>
			</header>
			<Pointer />
		</>
	)
}

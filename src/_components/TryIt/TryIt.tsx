import { Link } from 'react-router'

export default function TryIt() {
	return (
		<section className='min-h-[50dvh] bg-black px-4 pb-20 flex items-center'>
			<div className='max-w-200 mx-auto flex flex-col items-center gap-8 text-center'>
				<h2 className='font-display font-bold uppercase text-accent text-5xl lg:text-7xl leading-[1.05]'>
					<span className='block'>Spróbuj</span>
					<span className='relative inline-block isolate px-4 text-black'>
						<span className='absolute inset-0 -z-10 -rotate-2 -skew-x-6 bg-accent' />
						sam!
					</span>
				</h2>

				<p className='text-white/70 text-lg max-w-[40ch] text-balance font-display font-bold'>
					Powiedz co dziś robiłeś. <br /> Podpowiemy, co masz dzisiaj zrobić.
				</p>

				<div className='flex w-full flex-col gap-4 sm:w-auto sm:flex-row'>
					<Link to='/login' className='font-display font-bold uppercase bg-accent text-black px-8 py-4 -skew-x-6 transition-transform hover:-translate-y-1'>
						Zaloguj się
					</Link>
					<Link to='/register' className='font-display font-bold uppercase border-2 border-accent text-accent px-8 py-4 -skew-x-6 transition-colors hover:bg-accent hover:text-black'>
						Załóż konto
					</Link>
				</div>

				<p className='text-white/50 text-sm'>Nie masz konta? Rejestracja to pierwszy krok.</p>
			</div>
		</section>
	)
}

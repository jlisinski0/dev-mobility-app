export default function NavBurger({ isClicked }: { isClicked: boolean }) {
	return (
		<>
			<button
				type='button'
				aria-expanded={isClicked}
				aria-label={`${isClicked ? 'Zamknij menu' : 'Otwórz menu'}`}
				className='relative lg:hidden py-2 px-5 cursor-pointer before:absolute before:-inset-y-3 before:inset-x-0'>
				<div className='relative w-4 h-2'>
					<div className={`absolute bg-white w-full h-0.5 top-0 transition-transform duration-300 ease-in-out ${isClicked ? 'translate-y-[3px] rotate-45' : ''}`}></div>
					<div className={`absolute bg-white w-full h-0.5 bottom-0 transition-transform duration-300 ease-in-out ${isClicked ? '-translate-y-[3px] -rotate-45' : ''}`}></div>
				</div>
			</button>
		</>
	)
}

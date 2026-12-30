export default function FormHeading({ text1, text2 }: { text1: string; text2: string }) {
	return (
		<h1 className='font-display font-bold uppercase text-accent text-5xl lg:text-7xl leading-[1.05]'>
			<span className='block'>{text1}</span>
			<span className='relative inline-block isolate px-4 text-black'>
				<span className='absolute inset-0 -z-10 -rotate-2 -skew-x-6 bg-accent' />
				{text2}
			</span>
		</h1>
	)
}

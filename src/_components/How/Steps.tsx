import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)
const steps = [
	{ title: 'Opisujesz dzień', text: 'Godziny siedzenia, przerwy i ostatni trening.' },
	{ title: 'Dostajesz plan', text: 'Trening i rozciąganie dopasowane do Ciebie.' },
	{ title: 'Odzyskujesz formę', text: 'Ćwiczysz to, czego dziś naprawdę potrzebujesz.' },
]

export default function Steps() {
	const container = useRef<HTMLDivElement>(null)

	useGSAP(
		() => {
			const items = gsap.utils.toArray<HTMLElement>('.step')
			gsap.set(items.slice(1), { autoAlpha: 0, y: 60 })

			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: container.current,
					start: 'top',
					end: '+=2000',
					pin: true,
					scrub: 1,
				},
			})

			items.slice(1).forEach((item, i) => {
				tl.to(items[i], { autoAlpha: 0, y: -60 }).to(item, { autoAlpha: 1, y: 0 })
			})
		},
		{ scope: container },
	)

	return (
		<div id='how' ref={container} className='relative h-screen overflow-hidden text-white'>
			{steps.map((step, i) => (
				<div key={step.title} className='step absolute inset-0 flex flex-col items-center justify-center gap-3 px-5 text-center'>
					<span className='text-accent font-bold text-4xl font-display'>0{i + 1}</span>
					<h2 className='font-display text-4xl font-extrabold'>{step.title}</h2>
					<p className='text-white/60 max-w-sm'>{step.text}</p>
				</div>
			))}
		</div>
	)
}

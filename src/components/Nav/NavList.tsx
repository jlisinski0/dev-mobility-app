import { navItems } from '../../data/nav'
import type { ComponentProps } from 'react'

export default function NavList({ className = '', ...props }: ComponentProps<'ul'>) {
	return (
		<ul {...props} className={className}>
			{navItems.map(({ id, href, name }) => (
				<li className='transition-all duration-300 hover:text-accent font-display font-bold' key={id}>
					<a className='block w-full' href={href}>
						{name}
					</a>
				</li>
			))}
		</ul>
	)
}

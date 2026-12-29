import NavMobile from './NavMobile'

import { LucideUser } from 'lucide-react'

export default function NavRight() {
	return (
		<div className='flex'>
			<NavMobile />
			<LucideUser className='hover:text-accent duration-300 transition-colors cursor-pointer' />
		</div>
	)
}

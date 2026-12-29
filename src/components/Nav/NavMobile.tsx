import { useState } from 'react'
import NavBurger from './NavBurger'
import NavListMobile from './NavListMobile'

export default function NavMobile() {
	const [isClicked, setIsClicked] = useState(false)

	const handleClick = () => {
		setIsClicked(prev => !prev)
	}

	return (
		<>
			<div onClick={handleClick}>
				<NavBurger isClicked={isClicked} />
			</div>
			{isClicked && <NavListMobile />}
		</>
	)
}

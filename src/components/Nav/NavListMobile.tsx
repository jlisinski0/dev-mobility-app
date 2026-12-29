import NavList from './NavList'

export default function NavListMobile() {
	return (
		<div className='fixed top-16 left-0 w-full bg-[#060607] text-white  lg:hidden'>
			<NavList className='flex flex-col gap-4 p-5 px-10 max-w-200 mx-auto' />
		</div>
	)
}

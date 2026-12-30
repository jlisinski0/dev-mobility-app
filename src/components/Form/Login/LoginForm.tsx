import { Link } from 'react-router'
import { goUp } from '../goUp'

import InputContainer from '../InputContainer'
import FormHeading from '../FormHeading'
import { useEffect } from 'react'

export default function LoginForm() {
	useEffect(() => {
		goUp()
	}, [])

	return (
		<section className='flex min-h-dvh flex-col items-center justify-center bg-black px-5 py-20 text-center'>
			<FormHeading text1='Zaloguj' text2='się!' />
			<form action='' className='mt-10 flex w-full max-w-sm flex-col gap-6'>
				<InputContainer id='username' type='text' name='username' title='Nazwa użytkownika' />
				<InputContainer id='password' type='password' name='password' title='Hasło' placeholder='••••••••' />

				<button type='submit' className='group relative isolate mt-2 cursor-pointer py-4 font-display font-extrabold uppercase text-black'>
					<span className='absolute inset-0 -z-10 -skew-x-6 bg-accent transition-transform duration-300 group-hover:skew-x-6' />
					Zaloguj się!
				</button>
			</form>
			<p className='mt-6 text-sm text-gray-400'>
				Nie masz konta?{' '}
				<Link to='/register' className='font-bold text-accent hover:underline'>
					Zarejestruj się
				</Link>
			</p>
		</section>
	)
}

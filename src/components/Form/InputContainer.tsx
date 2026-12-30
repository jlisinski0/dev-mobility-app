import type { InputContainerProp } from '../../types/form'

export default function InputContainer({ id, type, name, placeholder, title }: InputContainerProp) {
	return (
		<div className='group w-full text-left'>
			<label
				htmlFor={id}
				className='mb-2 inline-block -skew-x-6 px-2 font-heading text-xs font-bold uppercase tracking-widest text-gray-400 transition-colors group-focus-within:bg-accent group-focus-within:text-black'>
				{title}
			</label>
			<input
				type={type}
				name={name}
				id={id}
				placeholder={placeholder}
				required
				className='w-full border-2 border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-accent focus:shadow-[0_0_20px_rgba(163,230,53,0.35)]'
			/>
		</div>
	)
}

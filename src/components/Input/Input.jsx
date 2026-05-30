import { forwardRef } from 'react';
import styles from './Input.module.css';
import cn from 'classname';


const Input = forwardRef(function Input({  isValid = true, ...props }, ref) {
	return (
		<input
			{...props}
			ref={ref}
			className={cn(styles['journal-input'], {
				[styles['invalid']] : !isValid
			})}/>
	);
});

export default Input;

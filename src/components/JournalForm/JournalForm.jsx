import { useContext, useEffect, useReducer, useRef } from 'react';
import Button from '../Button/Button';
import styles from './JournalForm.module.css';
import cn from 'classname';
import { formReducer, INITIAL_STATE } from './JournalForm.state';
import Input from '../Input/Input';
import { UserContext } from '../../context/user.context';

function JournalForm({onSubmit, data, onDelete}) {
	const [formState, dispathForm] = useReducer(formReducer, INITIAL_STATE);
	const { isValid, isFormReadyToSubmit, values } = formState;
	const titleRef = useRef();
	const dateRef = useRef();
	const postRef = useRef();
	const {userId} = useContext(UserContext);

	const focusError = (isValid) => {
		switch(true) {
		case !isValid.title:
			titleRef.current.focus();
			break;
		case !isValid.date:
			dateRef.current.focus();
			break;
		case !isValid.post:
			postRef.current.focus();
			break;
		}
	};
	
	useEffect(() => {
		if (!data) {
			dispathForm({type: 'CLEAR'});
			dispathForm({type: 'SET_VALUES', payload: {userId: userId}});
		}
		dispathForm({type: 'SET_VALUES', payload: {...data}});
	}, [data]);

	useEffect(() => {
		let timmerId;
		if (!isValid.date || !isValid.post || !isValid.title) {
			focusError(isValid);
			timmerId = setTimeout(()=>{
				dispathForm({type: 'RESET_VALIDITY'});
			}, 2000);
		}
		return () => {
			clearTimeout(timmerId);
		};
	}, [isValid]);
 
	useEffect(()=> {
		if (isFormReadyToSubmit) {
			onSubmit(values);
			dispathForm({type: 'CLEAR'});
			dispathForm({type: 'SET_VALUES', payload: {userId: userId}});

		}
	}, [isFormReadyToSubmit, values, onSubmit, userId]);

	useEffect(() => {
		dispathForm({type: 'SET_VALUES', payload: {userId: userId}});
	}, [userId, onSubmit]);


	const onChange = (e) => {
		dispathForm({type: 'SET_VALUES', payload: {[e.target.name]: e.target.value}});
	};

	const addJournalItem = (e) => {
		e.preventDefault();
		dispathForm({type: 'SUBMIT'});
	};

	const deleteJournalItem = () => {
		onDelete(data.id);
		dispathForm({type: 'CLEAR'});
		dispathForm({type: 'SET_VALUES', payload: {userId: userId}});
	};
	return (
		<>
			<form className={styles['journal-form']} onSubmit={addJournalItem}>
				<div className={styles['title']}>
					<Input 
						type="text" 
						name='title'
						ref={titleRef}
						isValid= {isValid.title}
						onChange={onChange}
						value={values.title} 
						placeholder='Введите заголовок'
					/>
					{data?.id && <button 
						className={styles['delete']} 
						type='button'
						onClick={()=> deleteJournalItem()}>
						<img  src="./delete.svg" alt="delete" />
					</button>}
					
					
				</div>
				<div className={styles['input-div']}>
					<img src="./date.svg" alt="" />
					<label htmlFor="date">Дата</label>
					<Input 
						type="date" 
						name='date'
						ref={dateRef}
						isValid= {isValid.date}
						onChange={onChange}  
						value={values.date ? new Date(values.date).toISOString().slice(0, 10) : ''}
					/>

				</div>
				<div className={styles['input-div']}>
					<img src="./category.svg" alt="" />
					<label htmlFor="tag">Метки</label>
					<Input 
						name='tag'
						type="text" 
						onChange={onChange}
						value={values.tag}
						placeholder='Введите категорию'
					/>
				</div>
				<textarea 
					name="post" 
					ref={postRef}
					onChange={onChange}
					value={values.post}
					id="" 
					cols='20' 
					rows='10'
					placeholder='Введите текст'
					className={cn(styles['journal-textarea'], {
						[styles['invalid']] : !isValid.post
					})}></textarea>
				<div>
					<Button text='Сохранить'/>
				</div>
			</form>
		</>
	);
}

export default JournalForm;
import { useContext } from 'react';
import styles from './SelectUser.module.css';
import { UserContext } from '../../context/user.context';
import Button from '../Button/Button';
import { useLocalStorage } from '../../hooks/use-localstorage.hook';

function SelectUser() {
	
	const { userId, setUserId } = useContext(UserContext);
	const [users, setUsers] = useLocalStorage('users');

	const safeUsers = users || [
		{ id: 1, name: 'Пользователь 1' }
	];

	const changeUser = (e) => {
		setUserId(Number(e.target.value));        
	};

	const addUser = () => {
		const userName = prompt('Введите имя пользователя:');
		
		if (!userName || !userName.trim()) return;
		
		const userExists = safeUsers.some(
			user => user.name.toLowerCase() === userName.trim()
		);
		
		if (userExists) {
			 alert('пользователь с именем существует ');
			 return;
		}
		const newUser = {
			id: safeUsers.length > 0 ? Math.max(...safeUsers.map(u => u.id)) + 1 : 1,
			name: userName.trim()
		};

		setUsers([...safeUsers, newUser]);
		setUserId(newUser.id); 
	};

	return (
		<div className={styles['selecte-wrapper']}>
			<select 
				className={styles['header-select']} 
				name="user" 
				value={userId} 
				id="user" 
				onChange={changeUser}>
				{safeUsers.map(user => (
					<option key={user.id} className={styles['header-option']} value={user.id}>
						{user.name}
					</option>
				))}
			</select>
			<Button onClick={addUser} text='Добавить пользователя'/>
		</div>
	);
}

export default SelectUser;
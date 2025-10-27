import { use, useState } from "react";

const Users = ({ usersPromise }) => {
	const initialUsers = use(usersPromise);
	const [users, setUsers] = useState(initialUsers);
	const handleAddUser = (e) => {
		e.preventDefault();
		const name = e.target.name.value;
		const email = e.target.email.value;
		const newUser = { name, email };

		fetch("http://localhost:3000/users", {
			method: "POST",
			headers: {
				"content-type": "application/json",
			},
			body: JSON.stringify(newUser),
		})
			.then((res) => res.json())
			.then((data) => {
				const newUsers = [...users, data];
				setUsers(newUsers);
				e.target.reset();
			});
	};
	return (
		<>
			{/* Add New User */}
			<div>
				<form onSubmit={handleAddUser}>
					<input type="text" name="name" placeholder="Your Name" />
					<br />
					<input type="email" name="email" placeholder="Your Email" />
					<br />
					<button>Add User</button>
				</form>
			</div>
			{/* Display Users */}
			<div>
				{users.map((user) => (
					<p key={user.id}>
						Name : {user.name} E-mail : {user.email}
					</p>
				))}
			</div>
		</>
	);
};

export default Users;

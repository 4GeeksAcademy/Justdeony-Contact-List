import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useState } from "react";


export const Home = () => {

	const { store, dispatch } = useGlobalReducer()
	const [newContact, setNewContact] = useState({
		name: "",
		email: "",
		phone: ""
	});

	const [contactToEdit, setContactToEdit] = useState(null); // store contact being edited
	const [editContact, setEditContact] = useState({
		name: "",
		email: "",
		phone: ""
	});



	// Adding New Contact onto the List
	const handleAddContact = () => {
		if (!newContact.name.trim()) return;

		dispatch({
			type: "add_contact",
			payload: {
				id: store.contacts.length
					? store.contacts[store.contacts.length - 1].id + 1
					: 1,
				name: newContact.name,
				email: newContact.email,
				phone: newContact.phone,
				address: ""
			}
		});

		setNewContact({
			name: "",
			email: "",
			phone: ""
		});
	};

	return (
		<div className="container mt-5">
			<h1 className="text-center">Contacts</h1>

			{/* Button trigger modal */}
			<button
				type="button"
				className="btn btn-primary mb-3"
				data-bs-toggle="modal"
				data-bs-target="#addContactModal"
			>
				Add New Contact
			</button>

			{/* Modal */}
			<div
				className="modal fade"
				id="addContactModal"
				tabIndex="-1"
				aria-labelledby="addContactLabel"
				aria-hidden="true"
			>
				<div className="modal-dialog">
					<div className="modal-content">
						<div className="modal-header">
							<h5 className="modal-title" id="addContactLabel">
								Add New Contact
							</h5>
							<button
								type="button"
								className="btn-close"
								data-bs-dismiss="modal"
								aria-label="Close"
							></button>
						</div>
						<div className="modal-body">
							<input
								type="text"
								className="form-control mb-2"
								placeholder="Name"
								value={newContact.name}
								onChange={(e) =>
									setNewContact({ ...newContact, name: e.target.value })
								}
							/>

							<input
								type="email"
								className="form-control mb-2"
								placeholder="Email"
								value={newContact.email}
								onChange={(e) =>
									setNewContact({ ...newContact, email: e.target.value })
								}
							/>

							<input
								type="text"
								className="form-control"
								placeholder="Phone"
								value={newContact.phone}
								onChange={(e) =>
									setNewContact({ ...newContact, phone: e.target.value })
								}
							/>
						</div>

						<div className="modal-footer">
							<button
								type="button"
								className="btn btn-secondary"
								data-bs-dismiss="modal"
							>
								Close
							</button>

							<button
								type="button"
								className="btn btn-primary"
								data-bs-dismiss="modal"
								onClick={handleAddContact}
							>
								Save Contact
							</button>
						</div>

					</div>
				</div>
			</div>


			{/* Contacts list */}
			<ul className="list-group mt-3">
				{store.contacts.map((contact) => (
					<li key={contact.id} className="list-group-item">
						<h5>{contact.name}</h5>
						<p>Address: {contact.address || "N/A"}</p>
						<p>Phone: {contact.phone || "N/A"}</p>
						<p>Email: {contact.email || "N/A"}</p>
						<span
							className="badge bg-danger me-2"
							role="button"
							onClick={() => {
								dispatch({ type: "delete_contact", payload: { id: contact.id } });
							}
							}
						>
							Delete
						</span>

						<button
							className="btn btn-warning"
							data-bs-toggle="modal"
							data-bs-target="#editModal"
							onClick={() => {
								setContactToEdit(contact);
								setEditContact({
									name: contact.name,
									email: contact.email,
									phone: contact.phone
								});

							}}
						>
							Edit
						</button>


					</li>
				))}
			</ul>



			{/* Edit modal */}
			<div
				className="modal fade"
				id="editModal"
				tabIndex="-1"
				aria-hidden="true"
			>
				<div className="modal-dialog">
					<div className="modal-content">

						<div className="modal-header">
							<h5 className="modal-title">Edit Contact</h5>
							<button
								type="button"
								className="btn-close"
								data-bs-dismiss="modal"
							></button>
						</div>

						<div className="modal-body">
							<h1>Edit Profile</h1>
							<input
								type="Name"
								className="form-control mb-4"
								value={editContact.name}
								onChange={(e) =>
									setEditContact({ ...editContact, name: e.target.value })}
							/>


							<input
								type="email"
								className="form-control mb-4"
								placeholder="Email"
								value={editContact.email}
								onChange={(e) =>
									setEditContact({ ...editContact, email: e.target.value })
								}
							/>

							<input
								type="text"
								className="form-control"
								placeholder="Phone"
								value={editContact.phone}
								onChange={(e) =>
									setEditContact({ ...editContact, phone: e.target.value })
								}
							/>
						</div>
						<div className="modal-footer">
							<button
								type="button"
								className="btn btn-secondary"
								data-bs-dismiss="modal"
							>
								Cancel
							</button>

							<button
								type="button"
								className="btn btn-primary"
								data-bs-dismiss="modal"
								onClick={() => {
									dispatch({
										type: "update_contact",
										payload: {
											...contactToEdit,
											...editContact
										}

									});
								}}
							>
								Save Changes
							</button>
						</div>

					</div>
				</div>
			</div>
		</div>
	);
};

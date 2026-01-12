import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useState, useEffect } from "react";
import { AddContact } from "./AddContact.jsx";
import { EditContact } from "./EditContact.jsx";

export const Home = () => {
	const API_BASE = "https://playground.4geeks.com/contact";
	const AGENDA = "deony-lop"; // must stay consistent

	const { store, dispatch } = useGlobalReducer()

	const [contactToEdit, setContactToEdit] = useState(null); // store contact being edited
	const [editContact, setEditContact] = useState({
		name: "",
		email: "",
		phone: ""
	});

	// Handle creating a new contact
	const handleCreateContact = (contact) => {
		fetch(`${API_BASE}/agendas/${AGENDA}/contacts`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				...contact,
				address: " Unknown ",  // Default empty address
			})
		})
			.then(res => {
				if (!res.ok) {
					console.error("Failed to create contact");
					return;
				}
				return res.json();
			})
			.then(apiContact => {
				if (!apiContact || !apiContact.id) {
					console.error("API did not return a valid contact");
					return;
				}

				dispatch({
					type: "add_contact",
					payload: apiContact
				});
			});

	};



	// Handle saving edited contact
	const handleSaveEdit = () => {
		if (!contactToEdit) return;

		fetch(`${API_BASE}/agendas/${AGENDA}/contacts/${contactToEdit.id}`, {
			method: "PUT",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify(editContact)
		})
			.then(res => {
				if (!res.ok) {
					console.error("Failed to update contact");
					return;
				}
				return res.json();
			})
			.then(() => {
				dispatch({
					type: "update_contact",
					payload: {
						...contactToEdit,
						...editContact
					}
				});
			});
	};

	// Handle deleting a contact
	const handleDeleteContact = (id) => {
		fetch(`${API_BASE}/agendas/${AGENDA}/contacts/${id}`, {
			method: "DELETE"
		})
			.then(res => {
				if (!res.ok) {
					console.error("Failed to delete contact :(");
					return;
				}
				fetchContacts();

				dispatch({
					type: "delete_contact",
					payload: { id }
				});
			});
	};


	// API Setup and Sync
const fetchContacts = () => {
  fetch(`${API_BASE}/agendas/${AGENDA}/contacts`)
    .then(res => res.json())
    .then(data => {
      dispatch({
        type: "set_contacts",
        payload: data.contacts
      });
    });
};

	// Create Agenda
	useEffect(() => {
		fetch(`${API_BASE}/agendas/${AGENDA}`, {
			method: "POST"
		}).catch(() => { });
	}, []);

	useEffect(() => {
  fetchContacts();
}, []);



	// Adding New Contact onto the List
	// const handleAddContact = () => {
	// 	if (!newContact.name.trim()) return;

	// 	dispatch({
	// 		type: "add_contact",
	// 		payload: {
	// 			id: store.contacts.length
	// 				? store.contacts[store.contacts.length - 1].id + 1
	// 				: 1,
	// 			name: newContact.name,
	// 			email: newContact.email,
	// 			phone: newContact.phone,
	// 			address: ""
	// 		}
	// 	});

	// 	setNewContact({
	// 		name: "",
	// 		email: "",
	// 		phone: ""
	// 	});
	// };




	return (
		<>
			<AddContact onCreate={handleCreateContact} />


			<EditContact
				editContact={editContact}
				setEditContact={setEditContact}
				onSave={handleSaveEdit}
			/>

			{/* <ul className="list-group mt-3">
				{store.contacts.map((contact) => (
					<li key={contact.id} className="list-group-item">
						<h5>{contact.name}</h5>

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
			</ul> */}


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
							onClick={() => handleDeleteContact(contact.id)}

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




		</>
	);
};

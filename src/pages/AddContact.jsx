import { useState } from "react";

export const AddContact = ({ onCreate }) => {


const [newContact, setNewContact] = useState({
		name: "",
		email: "",
		phone: ""
	});


  // Handle form submission
  const handleSubmit = async () => {
  await onCreate(newContact);

    setNewContact({
      name: "",
      email: "",
      phone: "",
	  address: ""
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

								<input
									type="address"
									className="form-control my-2"
									placeholder="Address"
									value={newContact.address}
									onChange={(e) =>
										setNewContact({ ...newContact, address: e.target.value })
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
									onClick={handleSubmit}
								>
									Save Contact
								</button>
							</div>

						</div>
					</div>
				</div>
			</div>
  );
};

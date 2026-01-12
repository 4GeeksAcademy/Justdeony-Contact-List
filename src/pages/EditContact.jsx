



export const EditContact = ({ editContact, setEditContact, onSave }) => {
    return (    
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
                        type="text"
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

                    <input
                        type="address"
                        className="form-control my-4"
                        placeholder="Address"
                        value={editContact.address}
                        onChange={(e) =>
                            setEditContact({ ...editContact, address: e.target.value })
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
                        onClick={onSave}
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    </div>
    )
};

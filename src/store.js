export const initialStore = () => {
  return {
    message: "",
    contacts: []
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {


    // READ
    case "set_contacts":
      return {
        ...store,
        contacts: action.payload
      };

    // CREATE
    case "add_contact":
      return {
        ...store,
        contacts: [...store.contacts, action.payload]
      };

    // UPDATE
    case "update_contact":
      return {
        ...store,
        contacts: store.contacts.map(contact =>
          contact.id === action.payload.id ? action.payload : contact
        )
      };


    // DELETE
    case "delete_contact":
      return {
        ...store,
        contacts: store.contacts.filter(
          contact => contact.id !== action.payload.id
        )
      };

    default:
      return store;
  }
}
import {create} from 'zustand'

const useStore = create((set) => ({
    contacts: [],

    addContact:(newContact) => set((state) => ({
        contacts: [...state.contacts, newContact]
    }))
}))

export default useStore

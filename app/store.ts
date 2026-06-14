import { create } from 'zustand';

const useStore = create((set) => ({
	bears: 0,
	increasePopulation: () => set((state: any) => ({ bears: state.bears + 1})),
	removeAllBears: () => set({ bears: 0 }),
	updateBears: (newBears: any) => set({ bears: newBears }),
}))
const useStoreCurrent = create((set) => ({
	key: 'page',
	updateKey: (newKey: any) => set({ key: newKey }),
}))

interface Address {
	city: string;
}

export interface User {
	id: number;
	name: string;
	email: string;
	address: Address;
}

interface UserStore {
	users: User[];
	updateUsers: (newUsers: User[]) => void;
	getTop2Users: () => User[];
}

const useStoreUsers = create<UserStore>((set, get) => ({
	users: [],
	updateUsers: (newUsers: User[]) => set({ users: newUsers }),
	getTop2Users: () => {
		const top2users = get().users.slice(0, 2);
		return top2users;
	}
}));

export default { useStore, useStoreCurrent, useStoreUsers };
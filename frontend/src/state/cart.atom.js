import { atomWithStorage } from 'jotai/utils'

export const cartItemsList = atomWithStorage("cartItems", []);
export const cartItemsNo = atomWithStorage("cartNoItems", 0);

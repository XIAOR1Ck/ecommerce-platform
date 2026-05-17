import { atomWithStorage } from "jotai/utils";

export const userRole = atomWithStorage("role", "");
export const isLoggedIn = atomWithStorage("isLoggedIn", false);


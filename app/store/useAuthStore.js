import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  // using persist to keep the user logged in across multiple pages
  persist(
    (set) => ({
      userRole: null,
      admin: null,
      rider: null,

      setAdminSession: (adminData) =>
        set({ userRole: "admin", admin: adminData, rider: null }),

      setRiderSession: (riderData) =>
        set({ userRole: "rider", rider: riderData, admin: null }),

      logOut: () => set({ userRole: null, rider: null, admin: null }),
    }),
    {
      name: "delivery-auth-storage",
    },
  ),
);

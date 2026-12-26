"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./firebase";

export type Seller = {
  shopName: string;
  district: string;
  about: string;
  verified: boolean;
};

type AuthContextType = {
  user: User | null;
  seller: Seller | null; // null = abhi seller nahi bana
  loading: boolean;
  refreshSeller: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [seller, setSeller] = useState<Seller | null>(null);
  const [loading, setLoading] = useState(true);

  const loadSeller = useCallback(async (uid: string) => {
    try {
      const snap = await getDoc(doc(db, "sellers", uid));
      setSeller(snap.exists() ? (snap.data() as Seller) : null);
    } catch (e) {
      console.error("Seller load error", e);
      setSeller(null);
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        try {
          // pehli baar login par users/{uid} bana do
          const ref = doc(db, "users", u.uid);
          const snap = await getDoc(ref);
          if (!snap.exists()) {
            await setDoc(ref, {
              name: u.displayName ?? "",
              phone: u.phoneNumber ?? "",
              email: u.email ?? "",
              createdAt: serverTimestamp(),
            });
          }
        } catch (e) {
          console.error("User doc error", e);
        }
        await loadSeller(u.uid);
      } else {
        setSeller(null);
      }
      setLoading(false);
    });
    return unsub;
  }, [loadSeller]);

  const refreshSeller = useCallback(async () => {
    if (auth.currentUser) await loadSeller(auth.currentUser.uid);
  }, [loadSeller]);

  const logout = useCallback(async () => {
    await signOut(auth);
  }, []);

  const value = useMemo(
    () => ({ user, seller, loading, refreshSeller, logout }),
    [user, seller, loading, refreshSeller, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth ko AuthProvider ke andar use karein");
  return ctx;
}
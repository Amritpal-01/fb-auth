"use client";

import { useEffect, useState, createContext, use } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/config/FirebaseConfig";
import { useRouter, usePathname } from "next/navigation";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const [isLoadingSession, setIsLoadingSession] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setIsLoadingSession(false);
      if (!currentUser) {
        console.log("Auth State Changed:", user);
        console.log("No user is logged in.");
        if (pathname === "/login" || pathname === "/register") {
          return;
        }
        router.push("/login");
      } else {
        setUser(currentUser);
        console.log("Auth State Changed:", user);
        console.log("User is logged in:", currentUser);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => use(AuthContext);

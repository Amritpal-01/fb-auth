"use client"
import { useAuth } from "@/context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "@/config/FirebaseConfig";

export default function Home() {
  const { user } = useAuth();

  const handler = async () => {
    try {
      await signOut(auth);
      console.log("User signed out successfully");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <>
      <h1>Welcome to the Firebase Auth App</h1>
      {user ? (
        <p>Logged in as: {user.email}</p>
      ) : (
        <p>Please log in to access more features.</p>
      )}

      {user && (
        <button
          onClick={() => {
            handler();
          }}
        >
          Sign Out
        </button>
      )}
    </>
  );
}

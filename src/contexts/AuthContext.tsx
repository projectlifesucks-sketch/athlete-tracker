import {
  createContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { User } from "firebase/auth";
import {
  signInWithGoogle,
  signOut,
  onAuthStateChanged,
  checkRedirectResult,
} from "../services/auth.service.ts";
import { getUser, createUser } from "../services/user.service.ts";
import type { AppUser } from "../types/user.ts";
import { UserRole } from "../config/roles.ts";

export interface AuthContextValue {
  firebaseUser: User | null;
  appUser: AppUser | null;
  role: UserRole | null;
  loading: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [appUser, setAppUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Handle redirect result on page load
    checkRedirectResult().catch(console.error);

    const unsubscribe = onAuthStateChanged(async (user) => {
      setFirebaseUser(user);
      if (user) {
        let userData = await getUser(user.uid);
        if (!userData) {
          await createUser(user.uid, {
            email: user.email ?? "",
            displayName: user.displayName ?? "",
            photoUrl: user.photoURL,
          });
          userData = await getUser(user.uid);
        }
        setAppUser(userData);
      } else {
        setAppUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const handleSignIn = async () => {
    await signInWithGoogle();
  };

  const handleSignOut = async () => {
    await signOut();
    setAppUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        appUser,
        role: appUser?.role ?? null,
        loading,
        signIn: handleSignIn,
        signOut: handleSignOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

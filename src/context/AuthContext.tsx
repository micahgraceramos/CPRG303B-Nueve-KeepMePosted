//TEMPORARY STUB — Accounts & Task Data replaces the inside with Supabase.

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type Session = {
  user: { email?: string };
};

type AuthValue = {
  session: Session | null;
  loading: boolean;
  testSignIn: (email: string) => void;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthValue | undefined>(undefined);

type Props = {
  children: ReactNode;
};

const AuthProvider = ({ children }: Props) => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading] = useState(false);

  //TEMPORARY — delete once Sign In calls supabase.auth.signInWithPassword
  const testSignIn = (email: string) => {
    setSession({ user: { email } });
  };

  const signOut = async () => {
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ session, loading, testSignIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthValue => {
  const value = useContext(AuthContext);
  if (value === undefined) {
    throw new Error("useAuth was called outside an AuthProvider.");
  }
  return value;
};

export default AuthProvider;

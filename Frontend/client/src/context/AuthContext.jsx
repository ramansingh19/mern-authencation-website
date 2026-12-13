import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import AuthContext from "./contextValue";
import api from "../lib/api";

const SESSION_KEY = "auth-session";

const readStoredSession = () => {
  const storedSession = localStorage.getItem(SESSION_KEY);
  if (!storedSession) return null;

  try {
    const session = JSON.parse(storedSession);
    if (
      typeof session.token === "string" &&
      session.token.trim().length > 0 &&
      session.user &&
      session.expiresAt > Date.now()
    ) {
      return session;
    }
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }

  localStorage.removeItem(SESSION_KEY);
  return null;
};

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readStoredSession);
  const [isCheckingSession, setIsCheckingSession] = useState(Boolean(session));

  const signIn = useCallback(({ token, user, expiresIn }) => {
    const nextSession = {
      token,
      user,
      expiresAt: Date.now() + expiresIn * 1000,
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
    setSession(nextSession);
    setIsCheckingSession(true);
  }, []);

  const signOut = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setSession(null);
    setIsCheckingSession(false);
  }, []);

  useEffect(() => {
    if (!session) return undefined;

    let active = true;
    api.get("/auth/me").catch((error) => {
      if (!active) return;
      if (error.response?.status === 401) {
        signOut();
      } else {
        console.error("Unable to verify the current session:", error.message);
      }
    }).finally(() => {
      if (active) setIsCheckingSession(false);
    });

    return () => {
      active = false;
    };
  }, [session, signOut]);

  useEffect(() => {
    if (!session) return undefined;
    const timeout = window.setTimeout(
      signOut,
      Math.max(0, session.expiresAt - Date.now())
    );
    return () => window.clearTimeout(timeout);
  }, [session, signOut]);

  const value = useMemo(
    () => ({
      user: session?.user ?? null,
      token: session?.token ?? null,
      isAuthenticated: Boolean(session?.token),
      isCheckingSession,
      signIn,
      signOut,
    }),
    [session, isCheckingSession, signIn, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

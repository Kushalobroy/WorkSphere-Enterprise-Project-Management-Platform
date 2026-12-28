
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import type {
  AuthContextType,
  User,
  LoginCredentials,
  RegisterCredentials,
} from "../types/auth.types";

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

const STORAGE_KEY = "worksphere_demo_user";

const DEMO_USER: User = {
  id: "101",
  name: "Kushal",
  email: "admin@worksphere.com",
  role: "ADMIN",
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize existing demo session
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem(STORAGE_KEY);

      if (storedUser) {
        setUser(JSON.parse(storedUser) as User);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Login
  const login = useCallback(
    async (credentials: LoginCredentials): Promise<void> => {
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (
        credentials.email !== DEMO_USER.email ||
        credentials.password !== "Password123"
      ) {
        throw new Error("Invalid email or password");
      }

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(DEMO_USER)
      );

      setUser(DEMO_USER);
    },
    []
  );

  // Registration - demo only
  const register = useCallback(
    async (credentials: RegisterCredentials): Promise<void> => {
      await new Promise((resolve) => setTimeout(resolve, 500));

      const newUser: User = {
        id: crypto.randomUUID(),
        name: credentials.name,
        email: credentials.email,
        role: "MEMBER",
      };

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(newUser)
      );

      setUser(newUser);
    },
    []
  );

  // Logout
  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  // Context value
  const value = useMemo(
    () => ({
      user,
      isAuthenticated: user !== null,
      isLoading,
      login,
      register,
      logout,
    }),
    [user, isLoading, login, register, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;

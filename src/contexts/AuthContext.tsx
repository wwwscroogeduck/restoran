import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  getToken: () => string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
        } catch (error) {
          localStorage.removeItem("user");
          localStorage.removeItem("token");
        }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch("http://localhost:3001/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      let data;
        try {
          data = await response.json();
        } catch (parseError) {
          throw new Error("Ошибка при обработке ответа сервера");
        }

        if (!response.ok) {
          const errorMessage = data.error || "Неизвестная ошибка";
          throw new Error(errorMessage);
        }

      if (data.id && data.email && data.name && data.token) {
        const userData = { id: data.id, email: data.email, name: data.name };
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", data.token);
        return true;
      }

        throw new Error("Неверный формат ответа от сервера");
      } catch (error: unknown) {
        throw error;
      }
  };

  const register = async (
    email: string,
    password: string,
    name: string
  ): Promise<boolean> => {
    try {
      const response = await fetch("http://localhost:3001/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, name }),
      });

      let data;
        try {
          data = await response.json();
        } catch (parseError) {
          throw new Error("Ошибка при обработке ответа сервера");
        }

        if (!response.ok) {
          const errorMessage = data.error || "Неизвестная ошибка";
          throw new Error(errorMessage);
        }

      if (data.id && data.email && data.name && data.token) {
        const userData = { id: data.id, email: data.email, name: data.name };
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", data.token);
        return true;
      }

        throw new Error("Неверный формат ответа от сервера");
      } catch (error: unknown) {
        throw error;
      }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  const getToken = (): string | null => {
    return localStorage.getItem("token");
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    getToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

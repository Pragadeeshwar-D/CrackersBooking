// src/context/UserContext.tsx
import React, { createContext, useState, ReactNode } from "react";

interface UserContextType {
  userName: string;
  setUserName: (name: string) => void;
}

export const UserContext = createContext<UserContextType>({
  userName: "",
  setUserName: () => {},
});

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [userName, setUserName] = useState("");

  return (
    <UserContext.Provider value={{ userName, setUserName }}>
      {children}
    </UserContext.Provider>
  );
};

import { createContext, useState, useEffect } from "react";

export const myContext = createContext();

export default function MyContext({ children }) {
  // लोकल स्टोरेज से यूज़र डेटा लोड करें ताकि रिफ्रेश पर लॉगआउट न हो
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem('user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      return null;
    }
  });

  const [employees, setEmployees] = useState([]);

  // जब भी यूज़र स्टेट बदले, उसे लोकल स्टोरेज में सेव करें
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  // यह फ़ंक्शन लॉगआउट के समय सभी स्टेट्स को रीसेट करेगा
  const resetState = () => {
    setUser(null);
    setEmployees([]);
    localStorage.removeItem('employees'); // लोकल स्टोरेज से भी डेटा हटाएँ
    localStorage.removeItem('user'); // लोकल स्टोरेज से भी यूज़र डेटा हटाएँ
  };

  const value = {
    user,
    setUser,
    employees,
    setEmployees,
    resetState,
  };

  return (
    <myContext.Provider value={value}>
      {children}
    </myContext.Provider>
  );
}
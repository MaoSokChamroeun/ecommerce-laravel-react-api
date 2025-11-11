// import { createContext, useState } from "react";

// export const AuthContext = createContext();
// export const AuthProvider = ({children}) =>{
//     const userInfo =  useState(JSON.parse(localStorage.getItem('userInfo')) || []);
//     const [user , setUser] = useState(userInfo);

//     const login = (user) =>{
//         setUser(user);
//     }

//     const logout = () =>{
//         localStorage.removeItem('userInfo');
//         setUser(null)
//     }

//     return <AuthContext.Provider value={{
//         user,
//         login,
//         logout
//     }}>
//         {children}
//     </AuthContext.Provider>
// }

import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Load from localStorage initially
  const storedUser = JSON.parse(localStorage.getItem("userInfo")) || null;
  const [user, setUser] = useState(storedUser);

  const login = (userData) => {
    localStorage.setItem("userInfo", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

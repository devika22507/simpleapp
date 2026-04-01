import { createContext,useState } from "react";

export const authContext=createContext();

export const AuthProvider=({children})=>{
    const [user,setUser]=useState(null);

    const login=(data)=>{
        setUser(data);
        localStorage.setItem("user",JSON.stringify(data));
    };

    const logout=()=>{
        setUser(null);
        localStorage.removeItem("user");
    };

    return (
        <authContext.Provider value={{user,login,logout}}>
            {children}
        </authContext.Provider>
    );
};

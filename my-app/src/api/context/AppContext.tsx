import { createContext, useContext, useState } from "react";

interface iAppContext  {
  isUserLoggedIn: boolean;
  handleLogin: (userDetails: any) => void 
}

export const AppContext = createContext<iAppContext | undefined>(undefined);

export const AppContextProvider : React.FC<{children:React.ReactNode}> = ({children}) =>{
    const [isUserLoggedIn, setIsUserLoggedIn] = useState(true);
    
    const handleLogin = (userDetails:any) =>{
        setIsUserLoggedIn(!!userDetails);
    }
    
     return (
    <>
      {isUserLoggedIn ? (
        <div>Loading...</div>
      ) : (
        <AppContext.Provider value={{ isUserLoggedIn, handleLogin }}>
          {children}
        </AppContext.Provider>
      )}
    </>
  );
}

export const useAppContext  = () => useContext(AppContext);
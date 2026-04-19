import { createContext } from "react";

export const CrudContext = createContext();

const CrudContextProvider = ({children}) => {
    return (
        <CrudContext.Provider value={{}}>
            {children}
        </CrudContext.Provider>
    )
}

export default CrudContextProvider
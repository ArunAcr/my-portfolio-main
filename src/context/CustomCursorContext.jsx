import { Children, createContext, useContext, useState } from "react";

const CursorLookTypes = ['default','hamburger','slider-drag'];

const CustomCursorContext = createContext({
    type:'default',
    setType:()=>{}
});

export const CustomCursorManager = ({ children }) => {
    const [type, setType] = useState('default')

    return (
        <CustomCursorContext.Provider value={{ type, setType }}>
            {children}
        </CustomCursorContext.Provider>
    )
}

export const useCursor = () => {
    return useContext(CustomCursorContext);
}
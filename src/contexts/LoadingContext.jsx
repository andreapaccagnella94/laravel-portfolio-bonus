import { createContext, useContext, useState } from "react";

// creo il contesto
const LoadingContext = createContext();

// definisco un custom Provider
function LoadingProvider({ children }) {
    // variabili di stato che voglio condividere
    const [isLoading, setIsLoading] = useState(false);

    return (
        <LoadingContext.Provider value={{ isLoading, setIsLoading }}>
            {children}
        </LoadingContext.Provider>
    )
}

// definisco una hook personalizzata
function useLoading() {
    return useContext(LoadingContext);
}

// esportiamo provider e hook
export { LoadingProvider, useLoading }
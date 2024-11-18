import { createContext, useContext, useState } from "react";

const GlobalContext = createContext({});

export function useGlobalContext() {
    return useContext(GlobalContext);
}

const initState = {
    AIContracts: []
}
export const GlobalContextProvider = ({ children }) => {
    const [state, setState] = useState(initState);
    const update = (newState) => {
        setState({ ...state, ...newState });
    }
    const updateWithPreviousState = (newState) => {
        setState((prevState) => ({ ...prevState, ...newState }));
    }
    return (
        <GlobalContext.Provider
            value={[
                state,
                { update, updateWithPreviousState }
            ]}
        >
            {children}
        </GlobalContext.Provider>
    );
}
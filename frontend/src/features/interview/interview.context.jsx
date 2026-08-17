import { createContext, useState } from "react";

export const Interviewcontext = createContext()

export const Interviewprovider = ({ children }) => {
    const [loading, setloading] = useState(false)
    const [report, setreport] = useState(null)

    return (
        <Interviewcontext.Provider value={{ loading, setloading, report, setreport }}>
            {children}
        </Interviewcontext.Provider>
    )
}
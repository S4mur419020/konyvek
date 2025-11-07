import { createContext } from "react";
import { useState } from "react";
import { KonyvLista } from "./adat"
export const KosarContext = createContext()

export const KosarProvider = ({ children }) => {

    const [kosarLista, setkosarLista] = useState([])
    function kosarba(adat) {
        console.log(adat)
        const sl = [...kosarLista]
        sl.push(KonyvLista[adat])
        setkosarLista([...sl])
    }

    return (
        <KosarContext.KosarProvider value={{ kosarLista, KonyvLista, kosarba }}>
            {children}
        </KosarContext.KosarProvider>
    )
}

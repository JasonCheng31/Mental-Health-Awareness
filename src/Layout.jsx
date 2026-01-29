import Header from "./Components/Header";
import { Outlet } from "react-router-dom";
import { PalBot } from "./Components/PalBot";
export function Layout(){
    return(
        <>
        <Header/>
        <PalBot></PalBot>
        <main>
            <Outlet/>
        </main>
        </>

    )
}
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Regisztracio from "./Regisztracio";
import Kezdooldal from "./Kezdooldal";

function Index(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Kezdooldal/>}></Route>
                <Route path="/kezdooldal" element={<Kezdooldal/>}></Route>
                <Route path="*" element={<Kezdooldal/>}></Route>
                <Route path="/regisztracio" element={<Regisztracio/>}></Route>
            </Routes>
        </BrowserRouter>
    )
}

export default Index;
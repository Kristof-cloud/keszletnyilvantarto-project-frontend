import { useState } from "react";
import { Link } from "react-router-dom";

function Regisztracio() {
    const [fhnev, setFhnev] = useState("");
    const [jelszo, setJelszo] = useState("");

    const kezel = (valasz) => {
        valasz.preventDefault();
        console.log("Felhasználónév:", fhnev);
        console.log("Jelszó:", jelszo);
    };

    return (
        <div>
        <form onSubmit={kezel}>
            <input
                type="text"
                placeholder="Felhasználónév"
                onChange={(valasz) => setFhnev(valasz.target.value)}
            />

            <input
                type="password"
                placeholder="Jelszó"
                onChange={(valasz) => setJelszo(valasz.target.value)}
            />

            <button type="submit">Regisztráció</button>
        </form>
        </div>
    );
}

export default Regisztracio;

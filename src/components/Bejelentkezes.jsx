import { useState } from "react";

function ellenoriz(fhnev, jsz, felhasznalok, setIsLoggedIn) {
  for (let felhasznalo of felhasznalok) {
    if (felhasznalo.fhnev === fhnev && felhasznalo.jsz === jsz) {
      console.log("Sikeres bejelentkezés!");
      setIsLoggedIn(true);
      return;
    }
  }
  console.log("Hibás felhasználónév vagy jelszó");
}

function Bejelentkezes() {
  const [fhnev, setFhnev] = useState("");
  const [jelszo, setJelszo] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const felhasznalok = [
    { fhnev: "admin", jsz: "1234" },
    { fhnev: "teszt", jsz: "abcd" }
  ];

  function Kuldes() {
    ellenoriz(fhnev, jelszo, felhasznalok, setIsLoggedIn);
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Felhasználónév"
        onChange={(e) => setFhnev(e.target.value)}
      />

      <input
        type="password"
        placeholder="Jelszó"
        onChange={(e) => setJelszo(e.target.value)}
      />

      <button onClick={Kuldes}>Bejelentkezés</button>

      {isLoggedIn && <p>Sikeres Bejelentkezés!</p>}
    </div>
  );
}

export default Bejelentkezes;

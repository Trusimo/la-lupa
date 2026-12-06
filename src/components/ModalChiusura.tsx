import { useEffect, useState } from "react";
import "./ModalChiusura.css";

type Giorno = {
    quando: string;
    stato: "aperto" | "chiuso";
    dettaglio: string;
};

// Periodo in cui il modale viene mostrato
const INIZIO = new Date("2026-12-01T00:00:00");
const FINE = new Date("2027-01-05T23:59:59");

const orariFestivi: Giorno[] = [
    { quando: "Mercoledì 23 dicembre", stato: "aperto", dettaglio: "Aperti a cena" },
    { quando: "24 – 25 – 26 dicembre", stato: "chiuso", dettaglio: "Chiusi" },
    { quando: "Domenica 27 dicembre", stato: "aperto", dettaglio: "Aperti a pranzo e cena" },
    { quando: "Lunedì 28 e martedì 29 dicembre", stato: "aperto", dettaglio: "Aperti a cena" },
    { quando: "Dal 30 dicembre al 5 gennaio", stato: "chiuso", dettaglio: "Chiusi" },
];

function ModalChiusura() {
    const oggi = new Date();
    const mostra = oggi >= INIZIO && oggi <= FINE;

    const [aperto, setAperto] = useState(mostra);

    // chiusura con il tasto Esc
    useEffect(() => {
        if (!aperto) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setAperto(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [aperto]);

    if (!aperto) return null;

    return (
        <div className="modal-overlay" onClick={() => setAperto(false)}>
            <div
                className="modal-content"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-titolo"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className="modal-close"
                    onClick={() => setAperto(false)}
                    aria-label="Chiudi"
                >
                    ×
                </button>

                <h2 id="modal-titolo">Orari delle Festività 🎄</h2>

                <ul className="modal-orari">
                    {orariFestivi.map((g, i) => (
                        <li
                            key={i}
                            className={`modal-riga ${g.stato}`}
                            style={{ animationDelay: `${0.45 + i * 0.1}s` }}
                        >
                            <span className="modal-quando">{g.quando}</span>
                            <span className="modal-stato">{g.dettaglio}</span>
                        </li>
                    ))}
                </ul>

                <p className="modal-riapertura">
                    Ci rivediamo dal <b>6 gennaio</b>!
                </p>

                <p className="modal-saluti">
                    <b>Buone feste!</b>
                    <br />
                    Lo staff de La Lupa 🐺🍝
                </p>
            </div>
        </div>
    );
}

export default ModalChiusura;
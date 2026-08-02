import { useState } from "react";
import "./ModalChiusura.css";

function ModalChiusura() {
    const oggi = new Date();

    const inizio = new Date("2026-08-01T00:00:00");
    const fine = new Date("2026-08-26T23:59:59");

    const mostra = oggi >= inizio && oggi <= fine;

    const [aperto, setAperto] = useState(mostra);

    if (!aperto) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button
                    className="modal-close"
                    onClick={() => setAperto(false)}
                >
                    ×
                </button>

                <h2>Chiusura estiva 🏖️</h2>

                <p>
                    Il ristorante resterà chiuso dall'<b>8 agosto al 26 agosto 2026 </b>.
                </p>

                <p>
                    Vi aspettiamo nuovamente dal 27 agosto.
                </p>

                <p>
                    <b>Buone vacanze!</b>
                    <br />
                    Lo staff de La Lupa 🐺🍝
                </p>
            </div>
        </div>
    );
}

export default ModalChiusura;
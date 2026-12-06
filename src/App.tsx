import Navbar from "./components/Navbar";
import Header from "./components/Header";
import First from "./components/First";
import MenuSection from "./components/MenuSection";
import ImageCarousel from "./components/ImageCarousel";
import Contatti from "./components/Contatti";
import Footer from "./components/Footer";

import amatricianaImg from "./assets/img/amatriciana.webp";
import cacioPepeImg from "./assets/img/caciopepe.webp";
import griciaImg from "./assets/img/gricia.webp";
import norcinaImg from "./assets/img/norcina.webp";
import carboImg from "./assets/img/carbo2.jpg";
import cacio2Img from "./assets/img/cacio3.jpg";
import amatri2Img from "./assets/img/amatri2.jpg";
import carbo2Img from "./assets/img/carbo3.jpg";
import ModalChiusura from "./components/ModalChiusura";

function App() {
  const antipasti = [
    { nome: "Affettato Misto di Salumi", nota_testo: "(per 1-2 persone)", prezzo: "14,00" },
    { nome: "Misto di Formaggi)", nota_testo: "(per 1-2 persone)", prezzo: "14,00" },
    { nome: "Fiore Sardo al Miele", prezzo: "12,00" },
    { nome: "Provola alla Griglia", prezzo: "12,00" },
    { nome: "Trippa alla Romana", nota_testo: "(Porzione degustazione, con Pecorino Romano DOP)", prezzo: "12,00" },
    { nome: "Supplì", nota_testo: "(4 pezzi)", prezzo: "9,50", nota: "*" },
    { nome: "Carciofi Fritti", nota_testo: "(6 pezzi)", prezzo: "8,50", nota: "*" },
    { nome: "Crocchette di Patate", nota_testo: "(6 pezzi)", prezzo: "8,50", nota: "*" },
    { nome: "Olive Ascolane", nota_testo: "(6 pezzi)", prezzo: "8,50", nota: "**" },
    { nome: "Fiori di Zucca", nota_testo: "(4 pezzi)", prezzo: "9,00", nota: "*" },
    { nome: "Patatine Fritte", prezzo: "6,00", nota: "*" },
  ];

  const primi = [
    { nome: "Bucatini all'Amatriciana", nota_testo: "(con Pecorino Romano DOP)" },
    { nome: "Spaghetti alla Carbonara", nota_testo: "(con Pecorino Romano DOP)" },
    { nome: "Maccheroncini al Cinghiale", nota_testo: "(Pasta fatta in casa con Grana Padano DOP)" },
    { nome: "Maccheroncini alla Gricia", nota_testo: "(Pasta fatta in casa con Pecorino Romano DOP)" },
    { nome: "Maccheroncini alla Norcina", nota_testo: "(Pasta fatta in casa con ragù bianco di salsiccia, salsa al tartufo nero e Grana Padano DOP)" },
    { nome: "Maccheroncini Cacio e Pepe", nota_testo: "(Pasta fatta in casa, in cestino di Grana Padano DOP e Pecorino Romano DOP)" },
    { nome: "Maccheroncini al Limone", nota_testo: "(Pasta fatta in casa)" },
  ];

  const secondi = [
    { nome: "Salsiccia alla griglia e patate fritte" },
    { nome: "Trippa alla Romana", nota_testo: "(con Pecorino Romano DOP)" },
  ];

  const dolci = [
    { nome: "Panna Cotta al Caramello", nota_testo: "(Fatta in casa)" },
    { nome: "Torta di Mele", nota_testo: "(Fatta in casa)" },
    { nome: "Torta di Pere e Cioccolato", nota_testo: "(Fatta in casa)" },
    { nome: "Mousse alla Nutella", nota_testo: "(Fatta in casa)" },
    { nome: "Sorbetto (Limone, Mela Verde)" },
    { nome: "Cantucci con Vin Santo" },
    { nome: "Sorbetto al Limone Affogato alla Vodka" },
    { nome: "Sorbetto alla Mela Verde Affogato al Calvados", nota: "*" },
    { nome: "Tartufo Gelato (Bianco, Nero o Pistacchio)" },
    { nome: "Gelato alla Crema" },
  ];

  const piattiImages = [amatricianaImg, carbo2Img, cacioPepeImg, griciaImg, norcinaImg, carboImg, cacio2Img, amatri2Img];

  return (
    <div className="app-container">
      <ModalChiusura />
      <Navbar />

      <header className="hero">
        <Header />
      </header>

      {/* Spostato l'ID "menu" qui per includere "La dieta falla a casa" */}
      <section id="menu" className="content text-center">
        <First
          titolo="La dieta falla a casa!"
          subtitle="Un angolo di Roma nel cuore di Nerviano. Vieni a scoprire l'autentica cucina romana."
        />

        <div className="menu-container">
          <MenuSection
            index={0}
            titolo="Antipasti"
            items={antipasti}
            legenda={["* Prodotti congelati", "** Potrebbe contenere il nocciolo"]}
          />
          <MenuSection index={1} titolo="Primi Piatti" prezzoFisso="15,5" items={primi} />

          <MenuSection
            index={2}
            titolo="Secondi"
            prezzoFisso="17"
            items={secondi}
          />

          <MenuSection
            index={3}
            titolo="Dolci"
            items={dolci}
            prezzoFisso="7"
            legenda={["* Distillato di mele francese"]}
          />
        </div>
      </section>

      <section id="piatti" className="our-dishes-section">
        <h2 className="section-title playfair-display">I Nostri Piatti</h2>
        <ImageCarousel images={piattiImages} interval={5000} />
      </section>

      <section id="contatti">
        <Contatti />
      </section>

      <Footer />
    </div>
  );
}

export default App;
import Header from "./components/Header";
import Footer from "./components/Footer";
import Principal from "./components/Principal";
import RegistroGuias from "./components/RegistroGuias";
import TablaGuias from "./components/TablaGuias";
import PanelEstado from "./components/PanelEstado";
import BuscarGuias from "./components/BuscarGuias";
import "./App.css";

function App() {
  const handleNavigate = (section: string) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Header onNavigate={handleNavigate} />
      <main>
        <Principal />
        <RegistroGuias />
        <TablaGuias />
        <PanelEstado />
        <BuscarGuias />
      </main>
      <Footer onNavigate={handleNavigate} />
    </>
  );
}

export default App;

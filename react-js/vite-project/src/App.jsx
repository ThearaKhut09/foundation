import "./App.css";
import FooterComponent from "./components/FooterComponent";
import HeaderComponent from "./components/HeaderComponent";
import SectionComponent from "./components/SectionComponent";

function App() {
  return (
    <>
      <HeaderComponent />
      <main>
        <SectionComponent />
      </main>
      <FooterComponent />
    </>
  );
}

export default App;

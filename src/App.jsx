import Section1 from "./components/Section1";
import Section2 from "./components/Section2";
import Section3 from "./components/Section3";
import Section4 from "./components/Section4";
import Section5 from "./components/section5";
import "./App.css";

function App() {
  return (
    <div className="all-sections">
      <section>
        <h2>Section 1</h2>
        <Section1 />
      </section>
      <section>
        <h2>Section 2</h2>
        <Section2 />
      </section>
      <section className="section-3">
        <h2>Section 3</h2>
        <Section3 />
      </section>
      <section>
        <h2>Section 4</h2>
        <Section4 />
      </section>
      <section>
        <h2>Section 5</h2>
        <Section5 />
      </section>
    </div>
  );
}

export default App;

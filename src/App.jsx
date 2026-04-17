import Footer from "./components/Footer";
import FormTarea from "./components/FormColor";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <section className="border border-primary m-5 text-center">
          <h1 className="mt-4">Bienvenido</h1>
          <h3 className="m-3">Ingrese el  <Color></Color></h3>
          <div>
          <FormColor></FormColor>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;

import Form from "./components/Form";

function App() {
  return (
    <>
      <header className="bg-lime-600 py-3">
        <div className="max-w-4xL mx-auto flex justify-between">
          <h1 className="text-center text-1g font-bold text-white">
            Contador de Calorias
          </h1>
        </div>
      </header>
      <section className="bg-lime-500 py-20 px-5">
        <div className="max-w-4xL mx-auto">
          <Form />
        </div>
      </section>
    </>
  );
}

export default App;

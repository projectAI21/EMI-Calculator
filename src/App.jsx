import EmiCalculator from "./components/EmiCalculator.jsx";

export default function App() {
  return (
    <main className="page">
      <header className="page__head">
        <h1>Loan EMI Calculator by Senthil Kumar</h1>
        <p>Enter your loan details to see what you will pay every month.</p>
      </header>
      <EmiCalculator />
      <footer className="page__foot">
        Results are estimates based on a reducing-balance loan. Your lender's
        final figures may differ slightly. © 2026 Senthil Kumar. All Rights Reserved.
      </footer>
    </main>
  );
}

import React from "react";
import InvoiceForm from "./components/InvoiceForm";
import InvoiceList from "./components/InvoiceList";
import "./styles.css";
//import logo from './logo.svg';
//import './App.css';

function App() {
  const refresh = () => window.location.reload();

  return (
    <div className="container">
      <h1>Facturation électronique 2026</h1>

      <InvoiceForm onCreated={refresh} />
      <InvoiceList />
    </div>
  );
}

export default App;

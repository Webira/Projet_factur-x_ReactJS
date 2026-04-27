import { useState } from "react";
import { createInvoice } from "../api";

export default function InvoiceForm({ onCreated }) {
  const [form, setForm] = useState({
    invoice_number: "",
    seller: {
      name: "WebDev SARL",
      siret: "12345678900012",
      vat: "FR12345678901",
      street: "10 rue de Paris",
      city: "Paris",
      zip: "75001",
    },
    buyer: { name: "" },
    vat_rate: 20,
    pdp_id: "PDP-FR-001",
    payment_terms: {
      days: 30,
      penalty_rate: "10%",
      penalty_fee: "40 EUR",
    },
    lines: [{ name: "", price: 0, quantity: 1 }],
  });

  const handleChange = (e, field) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const handleLineChange = (index, field, value) => {
    const lines = [...form.lines];
    lines[index][field] = value;
    setForm({ ...form, lines });
  };

  const addLine = () => {
    setForm({
      ...form,
      lines: [...form.lines, { name: "", price: 0, quantity: 1 }],
    });
  };

  const handleSubmit = async () => {
    const res = await createInvoice(form);
    alert("Facture créée !");
    onCreated();
  };

  return (
    <div className="card">
      <h2>Créer une facture</h2>

      <input
        placeholder="Numéro facture"
        onChange={(e) => handleChange(e, "invoice_number")}
      />

      <input
        placeholder="Client"
        onChange={(e) => setForm({ ...form, buyer: { name: e.target.value } })}
      />

      <h3>Lignes</h3>

      {form.lines.map((line, i) => (
        <div key={i}>
          <input
            placeholder="Description"
            onChange={(e) => handleLineChange(i, "name", e.target.value)}
          />
          <input
            type="number"
            placeholder="Prix"
            onChange={(e) =>
              handleLineChange(i, "price", Number(e.target.value))
            }
          />
          <input
            type="number"
            placeholder="Quantité"
            onChange={(e) =>
              handleLineChange(i, "quantity", Number(e.target.value))
            }
          />
        </div>
      ))}

      <button onClick={addLine}>+ Ajouter ligne</button>
      <button onClick={handleSubmit}>Générer Factur-X</button>
    </div>
  );
}

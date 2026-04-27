import { useEffect, useState } from "react";
import { getInvoices } from "../api";

export default function InvoiceList() {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const data = await getInvoices();
    setInvoices(data);
  };

  return (
    <div className="card">
      <h2>Factures</h2>

      <table>
        <thead>
          <tr>
            <th>N°</th>
            <th>Client</th>
            <th>Total</th>
            <th>Signature</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv, i) => (
            <tr key={i}>
              <td>{inv.invoice_number}</td>
              <td>{inv.buyer}</td>
              <td>{inv.total_ttc} €</td>
              <td>{inv.signature?.slice(0, 10)}...</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function InvoicePreview({ data }) {
  if (!data) return null;

  const total = data.lines.reduce(
    (sum, l) => sum + l.price * l.quantity,
    0
  );

  const ttc = total * 1.2;

  return (
    <div className="card">
      <h2>Preview</h2>

      <p><strong>Client :</strong> {data.buyer.name}</p>

      {data.lines.map((l, i) => (
        <div key={i}>
          {l.name} - {l.price} € x {l.quantity}
        </div>
      ))}

      <p>Total HT : {total} €</p>
      <p>Total TTC : {ttc} €</p>
    </div>
  );
}

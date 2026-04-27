const API_URL = "http://localhost:8000";

export async function createInvoice(data) {
  const res = await fetch(`${API_URL}/invoices`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function getInvoices() {
  const res = await fetch(`${API_URL}/invoices`);
  return res.json();
}

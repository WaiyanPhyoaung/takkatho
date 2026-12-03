import { useEffect, useState, type SubmitEvent } from "react";

type Expense = { id: string; label: string; amount: number };
const storageKey = "expense-tracker-v1";

function isExpense(value: unknown): value is Expense {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  return typeof row.id === "string" && row.id.length > 0 &&
    typeof row.label === "string" && row.label.trim().length > 0 &&
    typeof row.amount === "number" && Number.isSafeInteger(row.amount) && row.amount > 0;
}

function readExpenses(): Expense[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    return Array.isArray(data) ? data.filter(isExpense) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>(readExpenses);
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [importStatus, setImportStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(expenses));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [expenses]);

  function addExpense(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = label.trim();
    const value = Number(amount);
    if (!name || !Number.isSafeInteger(value) || value <= 0) {
      setError("အမည်နှင့် ၀ ထက် ကြီးသော ကိန်းပြည့်တစ်ခု ထည့်ပါ။");
      return;
    }
    const expense = { id: crypto.randomUUID(), label: name, amount: value };
    setExpenses((previous) => [...previous, expense]);
    setLabel("");
    setAmount("");
    setError("");
  }

  async function importSample() {
    setLoading(true);
    setImportStatus("နမူနာဖိုင် ဖတ်နေပါသည်။");
    try {
      const response = await fetch(`${import.meta.env.BASE_URL}expenses.json`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const incoming: unknown = await response.json();
      if (!Array.isArray(incoming) || !incoming.every(isExpense)) {
        throw new Error("Invalid expenses");
      }
      setExpenses((previous) => {
        const byId = new Map(previous.map((row) => [row.id, row]));
        for (const row of incoming) {
          if (!byId.has(row.id)) byId.set(row.id, row);
        }
        return [...byId.values()];
      });
      setImportStatus("နမူနာဖိုင် ဖတ်ပြီးပါပြီ။");
    } catch {
      setImportStatus("နမူနာဖိုင် ဖတ်၍မရပါ။ ပြန်စမ်းကြည့်ပါ။");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main lang="my">
      <h1>အသုံးစရိတ်မှတ်တမ်း</h1>
      <form onSubmit={addExpense} noValidate>
        <div>
          <label htmlFor="expense-label">အမည်</label>{" "}
          <input id="expense-label" value={label} onChange={(event) => setLabel(event.target.value)} />
        </div>
        <div>
          <label htmlFor="expense-amount">ပမာဏ (ကျပ်)</label>{" "}
          <input id="expense-amount" inputMode="numeric" value={amount}
            onChange={(event) => setAmount(event.target.value)} />
        </div>
        <button type="submit">စာရင်းထည့်မယ်</button>
        <p role="status">{error}</p>
      </form>
      <button type="button" onClick={importSample} disabled={loading}>နမူနာစာရင်း ထည့်မယ်</button>
      <p role="status">{importStatus}</p>
      {storageError && <p role="status">ဒီ browser ထဲတွင် စာရင်း သိမ်း၍ မရပါ။</p>}
      <h2>စုစုပေါင်း {total.toLocaleString()} ကျပ်</h2>
      {expenses.length === 0 ? <p>အသုံးစရိတ် မရှိသေးပါ။</p> : (
        <ul>
          {expenses.map((row) => (
            <li key={row.id}>
              {row.label} · {row.amount.toLocaleString()} ကျပ်{" "}
              <button type="button" aria-label={`${row.label} ဖျက်မယ်`}
                onClick={() => setExpenses((previous) => previous.filter((item) => item.id !== row.id))}>
                ဖျက်မယ်
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

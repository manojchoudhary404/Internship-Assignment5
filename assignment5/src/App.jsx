import { useState } from "react";

export default function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  
  function calculate(op) {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    if (op === "+") setResult(a + b);
    if (op === "-") setResult(a - b);
    if (op === "*") setResult(a * b);
    if (op === "/") setResult(b !== 0 ? a / b : "Can't divide by zero");
  }

  return (
    <div style={{ padding: "40px", maxWidth: "300px", margin: "auto", textAlign: "center" }}>
      <h2>Calculator</h2>
      <input type="number" placeholder="Number 1" value={num1} onChange={(e) => setNum1(e.target.value)} style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />
      <input type="number" placeholder="Number 2" value={num2} onChange={(e) => setNum2(e.target.value)} style={{ width: "100%", padding: "8px", marginBottom: "16px" }} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "20px" }}>
        <button onClick={() => calculate("+")}>Add</button>
        <button onClick={() => calculate("-")}>Subtract</button>
        <button onClick={() => calculate("*")}>Multiply</button>
        <button onClick={() => calculate("/")}>Divide</button>
      </div>
      <div style={{ border: "1px solid #ccc", padding: "12px", borderRadius: "6px" }}>
        Result: <strong>{result}</strong>
      </div>
    </div>
  );
}
"use client"
import { useState, useEffect } from "react"
import Link from "next/link"

export default function Database() {
  const [pin, setPin] = useState("")
  const [unlocked, setUnlocked] = useState(false)
  const [patients, setPatients] = useState<any[]>([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    const stored = localStorage.getItem("medireport_patients")
    if (stored) setPatients(JSON.parse(stored))
  }, [])

  const filtered = patients.filter((p) => {
    const q = search.toLowerCase()
    return `${p.name} ${p.phone} ${p.age} ${p.gender} ${p.symptoms} ${p.diagnosis} ${p.prescription} ${p.date}`.toLowerCase().includes(q)
  })

  if (!unlocked) {
    return (
      <div style={{ maxWidth: 500, margin: "80px auto", fontFamily: "sans-serif", padding: 20, textAlign: "center" }}>
        <h1 style={{ color: "#0d9488" }}>Hospital Database</h1>
        <p>Authorized staff only</p>
        <input type="password" value={pin} onChange={e => setPin(e.target.value)} placeholder="Enter PIN" style={{ display: "block", width: "100%", padding: 12, margin: "16px 0", borderRadius: 8, border: "1px solid #ccc", textAlign: "center", fontSize: 18 }} />
        <button onClick={() => pin === "2026" ? setUnlocked(true) : alert("Wrong PIN")} style={{ background: "#0d9488", color: "white", padding: "12px 20px", border: "none", borderRadius: 8, width: "100%", fontSize: 16, cursor: "pointer" }}>Unlock Database</button>
        <br /><br />
        <Link href="/">← Back to Registration</Link>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 1100, margin: "20px auto", fontFamily: "sans-serif", padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ color: "#0d9488", margin: 0 }}>Hospital Database</h1>
        <Link href="/">← Back</Link>
      </div>
      <p>Total patients: <b>{patients.length}</b> | Showing: <b>{filtered.length}</b></p>

      <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search anything: name, phone, age, symptom, diagnosis, prescription..." style={{ width: "100%", padding: 14, borderRadius: 8, border: "1px solid #ccc", fontSize: 15, boxSizing: "border-box" }} />

      <div style={{ overflowX: "auto", marginTop: 16 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#0d9488", color: "white" }}>
              <th style={{ padding: 10, textAlign: "left" }}>Name</th>
              <th style={{ padding: 10, textAlign: "left" }}>Age/Gender</th>
              <th style={{ padding: 10, textAlign: "left" }}>Phone</th>
              <th style={{ padding: 10, textAlign: "left" }}>Symptoms</th>
              <th style={{ padding: 10, textAlign: "left" }}>Diagnosis</th>
              <th style={{ padding: 10, textAlign: "left" }}>Prescription</th>
              <th style={{ padding: 10, textAlign: "left" }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #eee", background: i % 2 === 0 ? "#f9fafb" : "white" }}>
                <td style={{ padding: 10 }}>{p.name}</td>
                <td style={{ padding: 10 }}>{p.age} / {p.gender}</td>
                <td style={{ padding: 10 }}>{p.phone}</td>
                <td style={{ padding: 10 }}>{p.symptoms}</td>
                <td style={{ padding: 10 }}>{p.diagnosis}</td>
                <td style={{ padding: 10 }}>{p.prescription}</td>
                <td style={{ padding: 10 }}>{p.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p style={{ textAlign: "center", marginTop: 20 }}>No patients found. Register a patient first.</p>}
      </div>
    </div>
  )
}
"use client"
import { useEffect, useState } from "react"

export default function Home() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [age, setAge] = useState("")
  const [gender, setGender] = useState("Male")
  const [symptoms, setSymptoms] = useState("")
  const [diagnosis, setDiagnosis] = useState("")
  const [prescription, setPrescription] = useState("")
  const [saved, setSaved] = useState(false)
  const [patients, setPatients] = useState<any[]>([])
  const [search, setSearch] = useState("")
  //load saved patients when app opens
  useEffect(() => {
    const stored = localStorage.getItem("medireport_patients")
    if (stored) setPatients(JSON.parse(stored))
  }, [])
// Save patient to database
  const saveToDatabase = () => {
    const newPatient = { name, phone, age, gender, symptoms, diagnosis, prescription, date: new Date().toLocaleDateString() }
    const updated = [...patients, newPatient]
    setPatients(updated)
    localStorage.setItem("medireport_patients", JSON.stringify(updated))
    setSaved(true)
  }
  const handleNewPatient = () => {
  setName(""); setPhone(""); setAge(""); setGender("Male")
  setSymptoms(""); setDiagnosis(""); setPrescription(""); setSaved(false)
  window.scrollTo({ top: 0, behavior: "smooth" })
}

  const inputStyle = { display: "block", width: "100%", padding: 12, margin: "8px 0 16px", borderRadius: 8, border: "1px solid #ccc", boxSizing: "border-box" as const, fontSize: 15 }
  const labelStyle = { fontWeight: 600, fontSize: 14 }

  return (
    <div style={{ maxWidth: 560, margin: "30px auto", fontFamily: "sans-serif", padding: 20, textAlign: "center" }}>
      <h1 style={{ color: "#0d9488", fontSize: 56, fontWeight: 800, margin: 0 }}>Welcome to MediReport</h1>
      <p style={{ fontSize: 18, color: "#333", marginTop: 8 }}>General Hospital Buea</p>
      <p style={{ fontSize: 14, color: "#555", marginTop: 4 }}>Medical Report</p>

      <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
  <button onClick={() => window.print()} style={{ flex: 1, background: "#0f766e", color: "white", padding: "12px", border: "none", borderRadius: 8, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>
    🖨️ Print Report
  </button>
  <button onClick={handleNewPatient} style={{ flex: 1, background: "white", color: "#0f766e", padding: "12px", border: "2px solid #0f766e", borderRadius: 8, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>
    ➕ New Patient
  </button>
</div>

      <div style={{ textAlign: "left", marginTop: 28, background: "#fff", padding: 20, borderRadius: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
        <label style={labelStyle}>Full Name</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Ex: TONMEU CASY" style={inputStyle} />

        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Age</label>
            <input value={age} onChange={e => setAge(e.target.value)} placeholder="Ex: 24" style={inputStyle} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Gender</label>
            <select value={gender} onChange={e => setGender(e.target.value)} style={inputStyle}>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>
        </div>

        <label style={labelStyle}>Phone / WhatsApp</label>
        <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Ex: 675123456" style={inputStyle} />

        <label style={labelStyle}>Symptoms</label>
        <textarea value={symptoms} onChange={e => setSymptoms(e.target.value)} placeholder="Ex: Fever, headache for 3 days" style={{ ...inputStyle, height: 70 }} />

        <label style={labelStyle}>Diagnosis</label>
        <input value={diagnosis} onChange={e => setDiagnosis(e.target.value)} placeholder="Ex: Malaria" style={inputStyle} />

        <label style={labelStyle}>Prescription / Treatment</label>
        <textarea value={prescription} onChange={e => setPrescription(e.target.value)} placeholder="Ex: Artemether + Paracetamol, rest" style={{ ...inputStyle, height: 70 }} />

        <button onClick={saveToDatabase} style={{ background: "#0d9488", color: "white", padding: "14px 20px", border: "none", borderRadius: 8, width: "100%", fontSize: 17, fontWeight: 600, cursor: "pointer" }}>
          Generate Medical Report
        </button>
      </div>

      {saved && (
        <div style={{ textAlign: "left", marginTop: 20, background: "#ecfdf5", padding: 20, borderRadius: 12, border: "1px solid #6ee7b7" }}>
          <h3 style={{ marginTop: 0, color: "#065f46" }}>✅ Medical Report - {name}</h3>
          <p><b>Age / Gender:</b> {age} / {gender} &nbsp; | &nbsp; <b>Phone:</b> {phone}</p>
          <p><b>Symptoms:</b> {symptoms}</p>
          <p><b>Diagnosis:</b> {diagnosis}</p>
          <p><b>Prescription:</b> {prescription}</p>
          <p style={{ fontSize: 13, color: "#555" }}>Date: {new Date().toLocaleDateString()} - General Hospital Buea</p>
        </div>
      )}
    </div>
  )
}
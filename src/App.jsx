import { useState } from "react";
import TugasPage from "./components/TugasPage";
import MatkulPage from "./components/MatkulPage";
import "./App.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("tugas");

  return (
    <div className="container">
      <nav className="navbar">
        <button
          className={activeTab === "tugas" ? "nav-btn active" : "nav-btn"}
          onClick={() => setActiveTab("tugas")}
        >
          Daftar Tugas
        </button>
        <button
          className={activeTab === "matkul" ? "nav-btn active" : "nav-btn"}
          onClick={() => setActiveTab("matkul")}
        >
          Kelola Matkul
        </button>
      </nav>

      {activeTab === "tugas" ? <TugasPage /> : <MatkulPage />}
    </div>
  );
}
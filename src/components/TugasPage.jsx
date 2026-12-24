import { useEffect, useState } from "react";
import { getMatkul } from "../api/matkulApi";
import { getTugas, createTugas, updateTugas, deleteTugas } from "../api/tugasApi";

export default function TugasPage() {
  const [tugasList, setTugasList] = useState([]);
  const [matkulList, setMatkulList] = useState([]);
  const [filterStatus, setFilterStatus] = useState("");

  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    matkul_id: "",
    judul: "",
    deskripsi: "",
    deadline: "",
    status: "Belum",
  });

  const loadData = async (status = filterStatus) => {
    const [tugasData, matkulData] = await Promise.all([
      getTugas(status),
      getMatkul(),
    ]);
    setTugasList(tugasData);
    setMatkulList(matkulData);
  };

  useEffect(() => {
    loadData(filterStatus);
  }, [filterStatus]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setEditId(null);
    setForm({
      matkul_id: "",
      judul: "",
      deskripsi: "",
      deadline: "",
      status: "Belum",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.matkul_id || !form.judul.trim()) return;

    if (editId) {
      await updateTugas(editId, form);
    } else {
      await createTugas(form);
    }

    resetForm();
    loadData();
  };

  const handleEdit = (t) => {
    setEditId(t.id);
    setForm({
      matkul_id: t.matkul_id,
      judul: t.judul,
      deskripsi: t.deskripsi || "",
      deadline: t.deadline || "",
      status: t.status || "Belum",
    });
  };

  const handleDelete = async (id) => {
    if (!confirm("Yakin hapus tugas ini?")) return;
    await deleteTugas(id);
    loadData();
  };

  return (
    <div>
      <h2>Daftar Tugas</h2>

      <form onSubmit={handleSubmit} className="card-form">
        <select
          name="matkul_id"
          value={form.matkul_id}
          onChange={handleChange}
          required
        >
          <option value="">-- Pilih Mata Kuliah --</option>
          {matkulList.map((m) => (
            <option key={m.id} value={m.id}>
              {m.nama_matkul}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="judul"
          placeholder="Judul Tugas"
          value={form.judul}
          onChange={handleChange}
          required
        />

        <textarea
          name="deskripsi"
          placeholder="Deskripsi Tugas"
          rows="2"
          value={form.deskripsi}
          onChange={handleChange}
        />

        <input
          type="date"
          name="deadline"
          value={form.deadline}
          onChange={handleChange}
          required
        />

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="Belum">Belum</option>
          <option value="Selesai">Selesai</option>
        </select>

        <div className="form-actions">
          <button type="submit">{editId ? "Update Tugas" : "Tambah Tugas"}</button>
          {editId && (
            <button type="button" className="btn-secondary" onClick={resetForm}>
              Batal
            </button>
          )}
        </div>
      </form>

      <div className="filter-bar">
        <label>Filter Status: </label>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="">Semua</option>
          <option value="Belum">Belum</option>
          <option value="Selesai">Selesai</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Mata Kuliah</th>
            <th>Judul Tugas</th>
            <th>Deskripsi</th>
            <th>Deadline</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {tugasList.length === 0 ? (
            <tr>
              <td colSpan="7" className="empty">Belum ada data tugas.</td>
            </tr>
          ) : (
            tugasList.map((t, i) => (
              <tr key={t.id}>
                <td>{i + 1}</td>
                <td>{t.nama_matkul}</td>
                <td>{t.judul}</td>
                <td>{t.deskripsi}</td>
                <td>{t.deadline}</td>
                <td>{t.status}</td>
                <td className="aksi">
                  <button type="button" className="btn-sm" onClick={() => handleEdit(t)}>
                    Edit
                  </button>
                  <button type="button" className="btn-sm btn-danger" onClick={() => handleDelete(t.id)}>
                    Hapus
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
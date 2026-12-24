import { useEffect, useState } from "react";
import { getMatkul, createMatkul, updateMatkul, deleteMatkul } from "../api/matkulApi";

export default function MatkulPage() {
  const [matkulList, setMatkulList] = useState([]);
  const [namaMatkul, setNamaMatkul] = useState("");
  const [dosen, setDosen] = useState("");
  const [editId, setEditId] = useState(null);

  const loadData = async () => {
    const data = await getMatkul();
    setMatkulList(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!namaMatkul.trim() || !dosen.trim()) return;

    if (editId) {
      await updateMatkul(editId, { nama_matkul: namaMatkul, dosen });
    } else {
      await createMatkul({ nama_matkul: namaMatkul, dosen });
    }

    setNamaMatkul("");
    setDosen("");
    setEditId(null);
    loadData();
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setNamaMatkul(item.nama_matkul);
    setDosen(item.dosen);
  };

  const handleDelete = async (id) => {
    if (!confirm("Yakin hapus mata kuliah ini? Tugas terkait akan ikut terhapus.")) return;
    await deleteMatkul(id);
    loadData();
  };

  const handleCancel = () => {
    setEditId(null);
    setNamaMatkul("");
    setDosen("");
  };

  return (
    <div>
      <h2>Daftar Mata Kuliah</h2>

      <form onSubmit={handleSubmit} className="card-form">
        <input
          type="text"
          placeholder="Nama Mata Kuliah"
          value={namaMatkul}
          onChange={(e) => setNamaMatkul(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Nama Dosen"
          value={dosen}
          onChange={(e) => setDosen(e.target.value)}
          required
        />
        <div className="form-actions">
          <button type="submit">{editId ? "Update Matkul" : "Tambah Matkul"}</button>
          {editId && (
            <button type="button" className="btn-secondary" onClick={handleCancel}>
              Batal
            </button>
          )}
        </div>
      </form>

      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Mata Kuliah</th>
            <th>Dosen</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {matkulList.length === 0 ? (
            <tr>
              <td colSpan="4" className="empty">Belum ada data mata kuliah.</td>
            </tr>
          ) : (
            matkulList.map((m, i) => (
              <tr key={m.id}>
                <td>{i + 1}</td>
                <td>{m.nama_matkul}</td>
                <td>{m.dosen}</td>
                <td className="aksi">
                  <button type="button" className="btn-sm" onClick={() => handleEdit(m)}>
                    Edit
                  </button>
                  <button type="button" className="btn-sm btn-danger" onClick={() => handleDelete(m.id)}>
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
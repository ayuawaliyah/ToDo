import { supabase } from "../lib/supabase";

export async function getTugas(status = "") {
  let query = supabase
    .from("tugas")
    .select("*, matkul(nama_matkul)")
    .order("deadline", { ascending: true });

  if (status === "Belum" || status === "Selesai") {
    query = query.eq("status", status);
  }

  const { data, error } = await query;
  if (error) console.error(error);

  // Rapikan agar properti nama_matkul tetap di level atas seperti versi PHP API
  return (data || []).map((t) => ({
    ...t,
    nama_matkul: t.matkul?.nama_matkul || "-",
  }));
}

export async function createTugas(payload) {
  const { data, error } = await supabase
    .from("tugas")
    .insert([payload])
    .select();
  if (error) console.error(error);
  return data;
}

export async function updateTugas(id, payload) {
  const { data, error } = await supabase
    .from("tugas")
    .update(payload)
    .eq("id", id)
    .select();
  if (error) console.error(error);
  return data;
}

export async function deleteTugas(id) {
  const { error } = await supabase.from("tugas").delete().eq("id", id);
  if (error) console.error(error);
}
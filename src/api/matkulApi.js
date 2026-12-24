import { supabase } from "../lib/supabase";

export async function getMatkul() {
  const { data, error } = await supabase
    .from("matkul")
    .select("*")
    .order("id", { ascending: false });
  if (error) console.error(error);
  return data || [];
}

export async function createMatkul(payload) {
  const { data, error } = await supabase
    .from("matkul")
    .insert([payload])
    .select();
  if (error) console.error(error);
  return data;
}

export async function updateMatkul(id, payload) {
  const { data, error } = await supabase
    .from("matkul")
    .update(payload)
    .eq("id", id)
    .select();
  if (error) console.error(error);
  return data;
}

export async function deleteMatkul(id) {
  const { error } = await supabase.from("matkul").delete().eq("id", id);
  if (error) console.error(error);
}
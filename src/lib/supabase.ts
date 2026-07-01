import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. Check your .env file (locally) or your Cloudflare Pages environment variables (in production)."
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Tribute = {
  id: number;
  name: string;
  message: string;
  imageUrl: string | null;
  createdAt: string;
};

const TRIBUTE_PHOTOS_BUCKET = "tribute-photos";

export async function fetchTributes(): Promise<Tribute[]> {
  const { data, error } = await supabase
    .from("memorial_tributes")
    .select("id, name, message, image_url, created_at")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return (data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    message: row.message,
    imageUrl: row.image_url,
    createdAt: row.created_at,
  }));
}

export async function createTribute(params: {
  name: string;
  message: string;
  imageFile: File | null;
}): Promise<Tribute> {
  const { name, message, imageFile } = params;

  let imageUrl: string | null = null;

  if (imageFile) {
    const ext = imageFile.name.split(".").pop() || "jpg";
    const path = `${crypto.randomUUID()}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from(TRIBUTE_PHOTOS_BUCKET)
      .upload(path, imageFile, {
        cacheControl: "31536000",
        contentType: imageFile.type,
      });

    if (uploadError) throw new Error(uploadError.message);

    const { data: publicUrlData } = supabase.storage
      .from(TRIBUTE_PHOTOS_BUCKET)
      .getPublicUrl(path);

    imageUrl = publicUrlData.publicUrl;
  }

  const { data, error } = await supabase
    .from("memorial_tributes")
    .insert({ name, message, image_url: imageUrl })
    .select("id, name, message, image_url, created_at")
    .single();

  if (error) throw new Error(error.message);

  return {
    id: data.id,
    name: data.name,
    message: data.message,
    imageUrl: data.image_url,
    createdAt: data.created_at,
  };
}

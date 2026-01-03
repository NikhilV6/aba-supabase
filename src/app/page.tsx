import { supabase } from "@/lib/supabase/client";

export default async function Home() {
  const { data } = await supabase.from("test").select("*").limit(1);

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold">Supabase Connected ✅</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}

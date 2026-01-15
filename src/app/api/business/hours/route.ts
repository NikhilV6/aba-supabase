import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createServerSupabase();

  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: role, error: roleError } = await supabase
    .from("user_business_roles")
    .select("business_id")
    .single();

  if (roleError || !role) {
    return NextResponse.json(
      { error: "Business not found for user" },
      { status: 404 }
    );
  }

  const { data, error } = await supabase
    .from("business_hours")
    .select("*")
    .eq("business_id", role.business_id)
    .order("day_of_week");

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const supabase = await createServerSupabase();
  const body = await req.json();

  const { day_of_week, start_time, end_time } = body;

  const { data: role, error: roleError } = await supabase
    .from("user_business_roles")
    .select("business_id")
    .single();

  if (roleError || !role) {
    return NextResponse.json(
      { error: "Business not found for user" },
      { status: 404 }
    );
  }

  const { error } = await supabase.from("business_hours").upsert({
    business_id: role.business_id,
    day_of_week,
    start_time,
    end_time,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}

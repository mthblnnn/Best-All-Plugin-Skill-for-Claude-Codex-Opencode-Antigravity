import { NextRequest, NextResponse } from "next/server";
import { withAdminAuth } from "@/lib/admin-auth";
import { formatSupabaseError, getSupabase, supabaseConfigured } from "@/lib/dwic/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type SignupRow = {
  token_hash: string;
  email: string;
  status: string;
  command_count: number;
  created_at: string;
  last_seen_at: string;
};

export const GET = withAdminAuth<unknown>(async (request: NextRequest) => {
  if (!supabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Supabase not configured. Set DWIC_SUPABASE_URL and DWIC_SUPABASE_SERVICE_ROLE_KEY to view signups.",
      },
      { status: 503 },
    );
  }

  const sb = getSupabase();
  if (!sb) {
    return NextResponse.json({ error: "Supabase client unavailable" }, { status: 503 });
  }

  const url = new URL(request.url);
  const page = Math.max(1, parseInt(url.searchParams.get("page") || "1", 10));
  const limit = Math.min(500, Math.max(1, parseInt(url.searchParams.get("limit") || "50", 10)));
  const search = url.searchParams.get("search")?.trim() || "";
  const status = url.searchParams.get("status") || "all";

  let query = sb
    .from("profiles")
    .select("token_hash, email, status, command_count, created_at, last_seen_at", {
      count: "exact",
    })
    .not("email", "is", null)
    .order("created_at", { ascending: false });

  if (search) query = query.ilike("email", `%${search}%`);
  if (status !== "all") query = query.eq("status", status);

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let data: SignupRow[] | null = null;
  let count = 0;
  let totalSignups = 0;
  let paidCount = 0;
  try {
    const result = await query.range(from, to);
    if (result.error) {
      return NextResponse.json({ error: result.error.message }, { status: 500 });
    }
    data = result.data as SignupRow[] | null;
    count = result.count ?? 0;

    const counts = await Promise.all([
      sb
        .from("profiles")
        .select("token_hash", { count: "exact", head: true })
        .not("email", "is", null),
      sb
        .from("profiles")
        .select("token_hash", { count: "exact", head: true })
        .not("email", "is", null)
        .eq("status", "paid"),
    ]);
    totalSignups = counts[0].count ?? 0;
    paidCount = counts[1].count ?? 0;
  } catch (err) {
    return NextResponse.json({ error: formatSupabaseError(err) }, { status: 502 });
  }

  return NextResponse.json({
    signups: data ?? [],
    pagination: {
      page,
      limit,
      total: count,
      totalPages: Math.max(1, Math.ceil(count / limit)),
    },
    stats: {
      total: totalSignups,
      paid: paidCount,
      free: totalSignups - paidCount,
    },
  });
});

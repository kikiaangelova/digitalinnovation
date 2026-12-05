import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.98.0";
import { LEARNING_MODULES } from "../_shared/lesson-content/learning-modules.ts";
import { releaseLessonForRoles } from "../_shared/lesson-release.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
      "Cache-Control": "private, no-store",
    },
  });
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return json({ error: "Unauthorized" }, 401);

    const userClient = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } },
    );

    const { data: { user }, error: authError } = await userClient.auth.getUser();
    if (authError || !user) return json({ error: "Unauthorized" }, 401);

    const { data: roleRows, error: roleError } = await userClient
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id);
    if (roleError) return json({ error: "Forbidden" }, 403);

    // AuthContext treats a user without an explicit row as a student.
    const roles = new Set((roleRows || []).map((row) => row.role));
    if (roles.size === 0) roles.add("student");
    const canLearn = ["student", "teacher_verified", "admin"].some((role) => roles.has(role));
    if (!canLearn) return json({ error: "Forbidden" }, 403);

    const body = await req.json().catch(() => ({}));
    const slug = typeof body.slug === "string" ? body.slug : "";
    if (!/^[a-z0-9-]{1,100}$/.test(slug)) return json({ error: "Invalid module" }, 400);

    const module = LEARNING_MODULES.find((item) => item.slug === slug);
    if (!module) return json({ error: "Module not found" }, 404);

    return json({
      module: releaseLessonForRoles(module, roles, body.includeTeacherPack === true),
    });
  } catch {
    return json({ error: "Lesson unavailable" }, 500);
  }
});

import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { type, message, timeline, notes } = body;

    const anthropicKey = Deno.env.get("ANTHROPIC_API_KEY");

    if (anthropicKey) {
      let promptText = "";

      if (type === "severity" && message) {
        promptText = `You are an emergency response analyst. Analyze this distress message and return JSON with: severity (low/medium/high/critical), category (Safety/Medical/Road Accident/Other), recommendedActions (array of 3 strings), and summary (1 sentence). Message: "${message}"`;
      } else if (type === "summary" && timeline) {
        promptText = `You are an emergency incident analyst. Based on this timeline and notes, generate a concise incident summary (2-3 sentences). Timeline: ${JSON.stringify(timeline)}. Notes: ${notes || "None"}. Return JSON with: summary (string) and feedback (string with improvement suggestions).`;
      } else if (type === "fake_detection") {
        promptText = `You are an emergency alert fraud analyst. Analyze this alert data for signs of a false alarm. Return JSON with: isLikelyFake (boolean), confidence (0-100), reasons (array of strings), and recommendation (string). Data: ${JSON.stringify(body)}`;
      } else {
        promptText = `Analyze this emergency alert and provide feedback. Return JSON with: severity, summary, feedback. Data: ${JSON.stringify(body)}`;
      }

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": anthropicKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 512,
          messages: [{ role: "user", content: promptText + " Return ONLY valid JSON." }],
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.content?.[0]?.text || "";
        try {
          const parsed = JSON.parse(text);
          return new Response(JSON.stringify(parsed), {
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        } catch {
          return new Response(JSON.stringify({ summary: text.slice(0, 300), feedback: text.slice(0, 200) }), {
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }
      }
    }

    // Fallback responses when no API key
    if (type === "severity") {
      return new Response(JSON.stringify({
        severity: "high",
        category: "Safety",
        recommendedActions: ["Dispatch nearest helper", "Notify emergency contacts", "Monitor location updates"],
        summary: "High-priority distress alert detected based on message content.",
      }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    if (type === "summary") {
      return new Response(JSON.stringify({
        summary: "User reported an emergency. Helpers responded promptly and the situation was assessed. Appropriate action was taken to resolve the incident.",
        feedback: "Response time was within acceptable limits. Consider adding more detail to the initial alert for better severity classification.",
      }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    return new Response(JSON.stringify({
      severity: "medium",
      summary: "Alert analyzed. Standard response protocol recommended.",
      feedback: "Ensure all emergency contacts are up to date.",
    }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

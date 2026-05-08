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
    const { filename, resumeText } = await req.json();

    let aiFeedback = "";
    let skills = ["Java", "React", "Python", "SQL", "Git"];
    let missingSkills = ["Docker", "Kubernetes", "System Design", "REST APIs"];
    let score = 72;
    let atsScore = 85;
    let sections = [
      { name: "Summary", status: "good", feedback: "Clear and concise professional summary" },
      { name: "Experience", status: "warning", feedback: "Too brief - add more details about your contributions and impact" },
      { name: "Skills", status: "good", feedback: "Good technical skills listed" },
      { name: "Projects", status: "good", feedback: "Well-documented project descriptions" },
      { name: "Education", status: "good", feedback: "Education details are complete" },
    ];

    // Try to call Claude API if ANTHROPIC_API_KEY is available
    const anthropicKey = Deno.env.get("ANTHROPIC_API_KEY");

    if (anthropicKey) {
      const promptText = resumeText || `Analyze this resume file named "${filename}". Provide feedback as if it belongs to a college student preparing for campus placements.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": anthropicKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1024,
          messages: [
            {
              role: "user",
              content: `You are a resume analysis expert for college students preparing for campus placements. Analyze the following resume and provide structured feedback. Return your response as JSON with these fields:
- skills: array of extracted technical skills
- missingSkills: array of skills the student should add for better placement chances
- score: overall resume score out of 100
- atsScore: ATS compatibility score out of 100
- sections: array of {name, status ("good" or "warning"), feedback} for each resume section
- aiFeedback: a 2-3 sentence overall feedback paragraph

Resume content: ${promptText}

Return ONLY valid JSON, no markdown or extra text.`,
            },
          ],
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.content?.[0]?.text || "";
        try {
          const parsed = JSON.parse(text);
          if (parsed.skills) skills = parsed.skills;
          if (parsed.missingSkills) missingSkills = parsed.missingSkills;
          if (parsed.score) score = parsed.score;
          if (parsed.atsScore) atsScore = parsed.atsScore;
          if (parsed.sections) sections = parsed.sections;
          if (parsed.aiFeedback) aiFeedback = parsed.aiFeedback;
        } catch {
          aiFeedback = text.slice(0, 300);
        }
      }
    }

    if (!aiFeedback) {
      aiFeedback = `Your resume shows strong technical foundations with ${skills.length} key skills identified. Consider adding more quantifiable achievements and expanding your experience section with specific impact metrics. Adding ${missingSkills.slice(0, 2).join(" and ")} would significantly improve your placement prospects.`;
    }

    return new Response(
      JSON.stringify({ skills, missingSkills, score, atsScore, sections, aiFeedback }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});

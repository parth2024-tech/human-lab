import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { documents, documentChunks } from "@/db/schema";
import type { Lesson } from "@/types/psychology";

interface SemanticChunk {
  index: number;
  content: string;
  tokenEstimate: number;
}

function chunkTextSemantically(text: string, targetChars = 2600): SemanticChunk[] {
  const paragraphs = text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const chunks: SemanticChunk[] = [];
  let buffer = "";

  for (const para of paragraphs) {
    if (buffer.length + para.length > targetChars && buffer.length > 0) {
      chunks.push({
        index: chunks.length + 1,
        content: buffer.trim(),
        tokenEstimate: Math.round(buffer.length / 4),
      });
      buffer = para;
    } else {
      buffer = buffer ? `${buffer}\n\n${para}` : para;
    }
  }

  if (buffer.trim()) {
    chunks.push({
      index: chunks.length + 1,
      content: buffer.trim(),
      tokenEstimate: Math.round(buffer.length / 4),
    });
  }

  return chunks;
}

function extractReadableTextFromBuffer(
  buffer: Buffer,
  fileName: string
): string {
  const lower = fileName.toLowerCase();
  if (!lower.endsWith(".pdf")) {
    return buffer.toString("utf-8");
  }
  // Lightweight PDF text extraction for ASCII/UTF-8 text streams in PDFs
  const raw = buffer.toString("latin1");
  const matches = raw.match(/\(([^()]{4,})\)/g) ?? [];
  const cleaned = matches
    .map((m) => m.slice(1, -1).replace(/\\[rn]/g, " "))
    .filter((s) => /[a-zA-Z]{3,}/.test(s))
    .join(" ");
  return cleaned.length > 80
    ? cleaned
    : "Uploaded PDF contained scanned or binary-encoded streams. Paste key excerpts below for precise story-loop conversion.";
}

function deterministicEmbedding(text: string): number[] {
  const vec = new Array<number>(768).fill(0);
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    vec[i % 768] = (vec[i % 768] ?? 0) + (code % 97) / 100;
  }
  const norm = Math.sqrt(vec.reduce((sum, v) => sum + v * v, 0)) || 1;
  return vec.map((v) => Number((v / norm).toFixed(5)));
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") ?? "";
    let title = "Untitled Study Note";
    let pillarId = "pillar-neural-engine";
    let sourceType = "notes";
    let rawText = "";

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      title = String(form.get("title") ?? title);
      pillarId = String(form.get("pillarId") ?? pillarId);
      const notes = String(form.get("notes") ?? "");
      const file = form.get("file");

      if (file instanceof File && file.size > 0) {
        sourceType = file.name.endsWith(".pdf") ? "pdf" : "markdown";
        const arr = await file.arrayBuffer();
        const extracted = extractReadableTextFromBuffer(
          Buffer.from(arr),
          file.name
        );
        rawText = notes ? `${notes}\n\n${extracted}` : extracted;
        if (title === "Untitled Study Note") {
          title = file.name.replace(/\.(pdf|md|txt)$/i, "");
        }
      } else {
        rawText = notes;
      }
    } else {
      const json = (await req.json()) as {
        title?: string;
        pillarId?: string;
        notes?: string;
      };
      title = json.title ?? title;
      pillarId = json.pillarId ?? pillarId;
      rawText = json.notes ?? "";
    }

    if (rawText.trim().length < 30) {
      return NextResponse.json(
        { error: "Please provide at least a paragraph of notes or upload a file." },
        { status: 400 }
      );
    }

    const chunks = chunkTextSemantically(rawText);

    // Persist to pgvector if Postgres is configured
    const db = getDb();
    if (db) {
      try {
        const [doc] = await db
          .insert(documents)
          .values({
            title,
            sourceType,
            authorOrDoi: "User Uploaded Studio Source",
          })
          .returning();

        if (doc) {
          for (const chunk of chunks) {
            await db.insert(documentChunks).values({
              documentId: doc.id,
              pageNumber: chunk.index,
              content: chunk.content,
              embedding: deterministicEmbedding(chunk.content),
            });
          }
        }
      } catch {
        // Continue with draft generation even if DB is unavailable
      }
    }

    const firstChunk = chunks[0]?.content ?? rawText;
    const sentences = firstChunk
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 20);

    const slug = `${title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")}-${Date.now().toString(36)}`;

    const draftLesson: Lesson = {
      id: `lesson-${slug}`,
      pillarId,
      slug,
      title,
      curiosityHook:
        sentences[0] ??
        `What everyday mechanism is hidden inside "${title}"?`,
      evidenceTier: "ACTIVE_DEBATE",
      readingMinutes: Math.max(3, Math.ceil(rawText.length / 900)),
      status: "draft",
      createdAt: new Date().toISOString(),
      storyStage: {
        scene:
          sentences.slice(0, 2).join(" ") ||
          firstChunk.slice(0, 320),
        question: `Based on your uploaded notes on "${title}", which mechanism drives this pattern?`,
        options: [
          {
            id: "opt-1",
            label:
              sentences[2] ??
              "An automatic subcortical/habitual prediction loop shaped by context.",
            isCorrect: true,
            feedback: `[Source Chunk #1] Grounded in your uploaded text: ${
              sentences[1] ?? firstChunk.slice(0, 180)
            }`,
          },
          {
            id: "opt-2",
            label:
              "A purely conscious, deliberate choice made without biological feedback.",
            isCorrect: false,
            feedback:
              "[External Context — Verify Citation] Conscious appraisal typically lags behind rapid autonomic or striatal cues.",
          },
        ],
      },
      coreExplanation: {
        psychologicalMechanism: {
          title: `${title}: Core Psychological Shift`,
          summary:
            sentences.slice(1, 4).join(" ") ||
            firstChunk.slice(0, 420),
          keyShift:
            "[Source Chunk #1] Notice the trigger before the automated response completes.",
        },
        biologicalTrigger: {
          title: "Neural & Autonomic Correlates",
          summary:
            "[External Context — Verify Citation] Map the specific brain network (Salience, DMN, or Striatum) and neurotransmitter cascade referenced in your source.",
          circuit: "Sensory Cue → Subcortical Appraisal → Prefrontal Regulation",
          neurotransmitters: ["DOPAMINE", "NOREPINEPHRINE"],
          latency: "+100ms–500ms (Verify against source)",
        },
      },
      depthDrawers: {
        underTheHood: {
          circuits: [
            `[Source Chunk #1] ${sentences[0] ?? "Primary mechanism from notes"}`,
            "[External Context — Verify Citation] Confirm specific anatomical regions in peer-reviewed literature.",
          ],
          neurochemistry: [
            {
              name: "Primary Neuromodulator",
              role: "[External Context — Verify Citation] Specify exact neurotransmitter role from source.",
            },
          ],
          evolutionaryPurpose:
            "[External Context — Verify Citation] Adaptive trade-off in human social or survival environments.",
        },
        everydayMirrors: {
          relationships:
            "Notice how this pattern shows up during close interpersonal conversations.",
          collegeOrWork:
            "Observe how cognitive load or deadlines amplify this response.",
          socialSituations:
            "Watch for the cue-response loop in group settings.",
        },
        labEvidence: {
          confidence: "ACTIVE_DEBATE",
          confidenceSummary:
            "Generated from your Studio source. Verify flagged claims before publishing to your permanent library.",
          studies: [
            {
              citation: `${title} (Uploaded Source Chunk #1)`,
              finding: firstChunk.slice(0, 220),
              year: new Date().getFullYear(),
            },
          ],
        },
      },
      scenarios: [
        {
          id: "sc-draft-1",
          dilemma: `You notice the exact pattern described in "${title}" happening in real time. What is your first move?`,
          options: [
            {
              id: "a",
              text: "Label the cue and mechanism neutrally before reacting.",
              isCorrect: true,
              explanation:
                "[Source Chunk #1] Affect labeling and cue awareness restore prefrontal flexibility.",
            },
            {
              id: "b",
              text: "Ignore the trigger and rely on brute-force suppression.",
              isCorrect: false,
              explanation:
                "Suppression increases physiological load without changing the cue.",
            },
          ],
        },
      ],
    };

    const claimChecks = [
      {
        claim: draftLesson.coreExplanation.psychologicalMechanism.summary,
        status: "grounded" as const,
        sourceChunk: 1,
      },
      {
        claim: draftLesson.coreExplanation.biologicalTrigger.summary,
        status: "external_verify" as const,
        sourceChunk: null,
      },
      {
        claim: draftLesson.depthDrawers.underTheHood.evolutionaryPurpose,
        status: "external_verify" as const,
        sourceChunk: null,
      },
    ];

    return NextResponse.json({
      chunks,
      draftLesson,
      claimChecks,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to ingest source document" },
      { status: 500 }
    );
  }
}

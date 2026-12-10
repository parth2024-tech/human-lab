export interface VerifiedCitation {
  title: string;
  authors: string;
  year: number | null;
  venue: string;
  doi: string | null;
  url: string | null;
  source: "CrossRef" | "SemanticScholar";
}

export async function verifyCitationQuery(
  query: string
): Promise<VerifiedCitation[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const results: VerifiedCitation[] = [];

  try {
    const crossRefUrl = `https://api.crossref.org/works?query=${encodeURIComponent(
      trimmed
    )}&rows=3&select=title,author,published-print,container-title,DOI,URL`;
    const res = await fetch(crossRefUrl, {
      headers: { "User-Agent": "HumanPsychPlatform/1.0 (mailto:research@local)" },
      signal: AbortSignal.timeout(4500),
    });

    if (res.ok) {
      const data = (await res.json()) as {
        message?: {
          items?: Array<{
            title?: string[];
            author?: Array<{ family?: string; given?: string }>;
            "published-print"?: { "date-parts"?: number[][] };
            "container-title"?: string[];
            DOI?: string;
            URL?: string;
          }>;
        };
      };

      for (const item of data.message?.items ?? []) {
        const title = item.title?.[0] ?? "Untitled Study";
        const firstAuthor = item.author?.[0]?.family ?? "Unknown";
        const year = item["published-print"]?.["date-parts"]?.[0]?.[0] ?? null;
        results.push({
          title,
          authors:
            (item.author?.length ?? 0) > 1
              ? `${firstAuthor} et al.`
              : firstAuthor,
          year,
          venue: item["container-title"]?.[0] ?? "Peer-Reviewed Journal",
          doi: item.DOI ?? null,
          url: item.URL ?? (item.DOI ? `https://doi.org/${item.DOI}` : null),
          source: "CrossRef",
        });
      }
    }
  } catch {
    // Graceful fallback if offline or rate-limited
  }

  if (results.length === 0) {
    try {
      const s2Url = `https://api.semanticscholar.org/graph/v1/paper/search?query=${encodeURIComponent(
        trimmed
      )}&limit=3&fields=title,authors,year,venue,externalIds,url`;
      const res = await fetch(s2Url, {
        signal: AbortSignal.timeout(4500),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          data?: Array<{
            title?: string;
            authors?: Array<{ name?: string }>;
            year?: number;
            venue?: string;
            externalIds?: { DOI?: string };
            url?: string;
          }>;
        };
        for (const paper of data.data ?? []) {
          const doi = paper.externalIds?.DOI ?? null;
          results.push({
            title: paper.title ?? "Untitled Study",
            authors: paper.authors?.[0]?.name ?? "Unknown",
            year: paper.year ?? null,
            venue: paper.venue ?? "Semantic Scholar",
            doi,
            url: paper.url ?? (doi ? `https://doi.org/${doi}` : null),
            source: "SemanticScholar",
          });
        }
      }
    } catch {
      // Offline fallback
    }
  }

  return results;
}

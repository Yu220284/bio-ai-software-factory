const SONIOX = "https://api.soniox.com/v1";

/**
 * Upload a short recording and return the transcript.
 * The API key stays with the caller and is never logged.
 */
export async function transcribeWithSoniox(
  file: File,
  lang: "en" | "ja",
  apiKey: string,
): Promise<string> {
  const signal = AbortSignal.timeout(20_000);
  const body = new FormData();
  body.set("file", file, safeName(file.name));

  const uploaded = await fetch(`${SONIOX}/files`, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}` },
    body,
    signal,
  });
  if (!uploaded.ok) throw new Error("upload");
  const uploadedJson = (await uploaded.json()) as { id?: unknown };
  const fileId = typeof uploadedJson.id === "string" ? uploadedJson.id : "";
  if (!fileId) throw new Error("upload");

  try {
    const created = await fetch(`${SONIOX}/transcriptions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "stt-async-v6",
        file_id: fileId,
        language_hints: [lang],
      }),
      signal,
    });
    if (!created.ok) throw new Error("create");
    const createdJson = (await created.json()) as { id?: unknown };
    const jobId = typeof createdJson.id === "string" ? createdJson.id : "";
    if (!jobId) throw new Error("create");

    const deadline = Date.now() + 18_000;
    let completed = false;
    while (Date.now() < deadline) {
      const statusRes = await fetch(`${SONIOX}/transcriptions/${jobId}`, {
        headers: { Authorization: `Bearer ${apiKey}` },
        signal,
      });
      if (!statusRes.ok) throw new Error("status");
      const statusJson = (await statusRes.json()) as { status?: unknown };
      if (statusJson.status === "completed") {
        completed = true;
        break;
      }
      if (statusJson.status === "error") throw new Error("failed");
      await new Promise((resolve) => setTimeout(resolve, 700));
    }
    if (!completed) throw new Error("timeout");

    const transcriptRes = await fetch(`${SONIOX}/transcriptions/${jobId}/transcript`, {
      headers: { Authorization: `Bearer ${apiKey}` },
      signal,
    });
    if (!transcriptRes.ok) throw new Error("transcript");
    const transcript = (await transcriptRes.json()) as { text?: unknown };
    return typeof transcript.text === "string" ? transcript.text.slice(0, 4000) : "";
  } finally {
    await fetch(`${SONIOX}/files/${fileId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${apiKey}` },
    }).catch(() => undefined);
  }
}

function safeName(name: string): string {
  const trimmed = name.trim().slice(0, 80);
  return trimmed || "dictation.webm";
}

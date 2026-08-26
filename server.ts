import express from "express";
import path from "path";
import crypto from "crypto";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper function to decrypt JioSaavn encrypted_media_url
function decryptJioSaavnMediaUrl(encryptedUrl: string): string {
  try {
    const key = Buffer.from("38346591", "utf-8");
    const decipher = crypto.createDecipheriv("des-ecb", key, null);
    decipher.setAutoPadding(true);
    let decrypted = decipher.update(encryptedUrl, "base64", "utf-8");
    decrypted += decipher.final("utf-8");
    // Standard JioSaavn audio files are available in 320/160/96 kbps
    return decrypted.replace(/_96\.mp4|_160\.mp4/g, "_320.mp4");
  } catch (err) {
    console.error("Error decrypting JioSaavn media url:", err);
    return "";
  }
}

// API endpoint to resolve JioSaavn songs (and other audio links) into streamable proxy endpoints
app.get("/api/audio-resolve", async (req, res) => {
  const songUrl = (req.query.url as string) || "https://www.jiosaavn.com/song/first-sight-background-score/ORolWjNeBnw";

  try {
    // Extract token from JioSaavn URL
    let token = "";
    const match = songUrl.match(/\/song\/[^/]+\/([a-zA-Z0-9_-]+)/) || songUrl.match(/token=([a-zA-Z0-9_-]+)/);
    if (match) {
      token = match[1];
    } else if (/^[a-zA-Z0-9_-]{8,15}$/.test(songUrl.trim())) {
      token = songUrl.trim();
    }

    if (!token) {
      token = "ORolWjNeBnw";
    }

    const saavnApiUrl = `https://www.jiosaavn.com/api.php?__call=webapi.get&token=${encodeURIComponent(
      token
    )}&type=song&pids=&_format=json&_marker=0&api_version=4&ctx=web6dot0`;

    const apiRes = await fetch(saavnApiUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        Accept: "application/json"
      }
    });

    if (apiRes.ok) {
      const data = await apiRes.json();
      let songData = null;

      if (data.songs && Array.isArray(data.songs) && data.songs.length > 0) {
        songData = data.songs[0];
      } else if (data[token]) {
        songData = data[token];
      } else if (data.id || data.title || data.song) {
        songData = data;
      }

      let audioStreamUrl = "";
      if (songData) {
        if (songData.encrypted_media_url) {
          audioStreamUrl = decryptJioSaavnMediaUrl(songData.encrypted_media_url);
        }
        if (!audioStreamUrl && songData.media_preview_url) {
          audioStreamUrl = songData.media_preview_url.replace("preview.saavncdn.com", "aac.saavncdn.com").replace("_96_p.mp4", "_320.mp4");
        }
        if (!audioStreamUrl && songData.media_url) {
          audioStreamUrl = songData.media_url;
        }
      }

      if (audioStreamUrl) {
        const proxyUrl = `/api/audio-proxy?url=${encodeURIComponent(audioStreamUrl)}`;
        return res.json({
          status: "ok",
          title: songData.song || songData.title || "First Sight Background Score",
          artist: songData.primary_artists || songData.singers || "Govind Vasantha / 96",
          directUrl: audioStreamUrl,
          streamUrl: proxyUrl
        });
      }
    }

    // Direct fallback if API parsing didn't return media link
    return res.json({
      status: "fallback",
      message: "Using embedded romantic ambient score"
    });
  } catch (err) {
    console.error("Audio resolve error:", err);
    return res.status(500).json({ error: "Failed to resolve audio" });
  }
});

// Audio proxy endpoint to bypass browser CORS restrictions and stream with range requests
app.get("/api/audio-proxy", async (req, res) => {
  const targetUrl = req.query.url as string;
  if (!targetUrl) {
    return res.status(400).send("Missing url parameter");
  }

  try {
    const range = req.headers.range;
    const fetchHeaders: Record<string, string> = {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      Referer: "https://www.jiosaavn.com/"
    };

    if (range) {
      fetchHeaders["Range"] = range;
    }

    const audioResponse = await fetch(targetUrl, {
      headers: fetchHeaders
    });

    if (!audioResponse.ok && audioResponse.status !== 206) {
      return res.status(audioResponse.status).send("Failed to stream audio");
    }

    res.status(audioResponse.status);
    const contentType = audioResponse.headers.get("content-type") || "audio/mp4";
    const contentLength = audioResponse.headers.get("content-length");
    const contentRange = audioResponse.headers.get("content-range");
    const acceptRanges = audioResponse.headers.get("accept-ranges") || "bytes";

    res.setHeader("Content-Type", contentType);
    res.setHeader("Accept-Ranges", acceptRanges);
    if (contentLength) res.setHeader("Content-Length", contentLength);
    if (contentRange) res.setHeader("Content-Range", contentRange);

    if (!audioResponse.body) {
      return res.end();
    }

    // Stream the web ReadableStream to Express response
    const reader = audioResponse.body.getReader();
    const streamToRes = async () => {
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (!res.write(value)) {
            await new Promise((resolve) => res.once("drain", resolve));
          }
        }
        res.end();
      } catch (streamErr) {
        console.error("Error streaming audio chunks:", streamErr);
        res.end();
      }
    };

    streamToRes();
  } catch (err) {
    console.error("Audio proxy error:", err);
    res.status(500).send("Audio proxy streaming error");
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Digital Bouquet server running on http://localhost:${PORT}`);
  });
}

startServer();

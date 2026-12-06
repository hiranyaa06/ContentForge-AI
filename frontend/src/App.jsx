import { useState } from "react";
import "./App.css";

const API_URL = "/api";

function App() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const generateContent = async () => {
    if (!topic.trim() || loading) return;

    setLoading(true);
    setResult("");

    try {
      const sessionResponse = await fetch(
        `${API_URL}/apps/contentforge/users/demo_user/sessions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({}),
        }
      );

      if (!sessionResponse.ok) {
        const text = await sessionResponse.text();
        throw new Error(
          `Session creation failed (${sessionResponse.status}): ${text}`
        );
      }

      const session = await sessionResponse.json();

      if (!session.id) {
        throw new Error("No session ID returned by ContentForge.");
      }

      const response = await fetch(`${API_URL}/run`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          app_name: "contentforge",
          user_id: "demo_user",
          session_id: session.id,
          new_message: {
            role: "user",
            parts: [
              {
                text: `Create a complete content package about:

${topic}

Use all four specialist agents.

Return the final response in exactly this order:

BLOG POST

SOCIAL MEDIA
- LinkedIn
- Instagram
- X (Twitter)

MARKETING EMAIL

VIDEO SCRIPT

Return only the final content package.
Do not include intermediate responses.
Do not mention internal agents or routing.`,
              },
            ],
          },
        }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(
          `ContentForge request failed (${response.status}): ${text}`
        );
      }

      const data = await response.json();

      let output = "";

      if (Array.isArray(data)) {
        for (let i = data.length - 1; i >= 0; i--) {
          const event = data[i];

          if (Array.isArray(event?.content?.parts)) {
            const text = event.content.parts
              .map((part) => part?.text || "")
              .join("")
              .trim();

            if (text) {
              output = text;
              break;
            }
          }

          if (typeof event?.text === "string" && event.text.trim()) {
            output = event.text.trim();
            break;
          }

          if (
            typeof event?.message === "string" &&
            event.message.trim()
          ) {
            output = event.message.trim();
            break;
          }
        }
      } else if (Array.isArray(data?.content?.parts)) {
        output = data.content.parts
          .map((part) => part?.text || "")
          .join("")
          .trim();
      } else if (typeof data?.content === "string") {
        output = data.content.trim();
      } else if (typeof data?.message === "string") {
        output = data.message.trim();
      } else if (typeof data?.text === "string") {
        output = data.text.trim();
      }

      if (!output) {
        throw new Error("ContentForge returned an empty response.");
      }

      setResult(output);
    } catch (error) {
      console.error("ContentForge error:", error);

      setResult(
        `Something went wrong.\n\n${
          error instanceof Error ? error.message : String(error)
        }`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">ContentForge</div>
        <div className="nav-tag">AI CONTENT STUDIO</div>
      </nav>

      <main>
        <section className="hero">
          <div className="badge">
            MULTI-AGENT CONTENT CREATION
          </div>

          <h1>
            Create content.
            <br />
            <span>Forge your ideas.</span>
          </h1>

          <p>
            One idea. Four AI specialists.
            <br />
            A complete content package.
          </p>
        </section>

        <section className="creator-card">
          <label>What do you want to create?</label>

          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Describe your topic or idea..."
          />

          <div className="generation-info">
            <div className="info-title">
              ContentForge automatically generates
            </div>

            <div className="content-list">
              <span>Blog</span>
              <span>Social Media</span>
              <span>Email</span>
              <span>Video Script</span>
            </div>
          </div>

          <button
            type="button"
            className="generate"
            onClick={generateContent}
            disabled={loading || !topic.trim()}
          >
            {loading ? "Generating..." : "Generate Complete Package"}
          </button>
        </section>

        {result && (
          <section className="result-card">
            <div className="result-header">
              <h2>Generated Content</h2>
              <span>CONTENTFORGE</span>
            </div>

            <div className="result-content">
              <pre>{result}</pre>
            </div>
          </section>
        )}
      </main>

      <footer>
        ContentForge · Built with Google ADK and Gemini
      </footer>
    </div>
  );
}

export default App;
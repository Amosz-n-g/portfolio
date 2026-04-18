export const PERSON = {
  // TEMPLATE: Replace with your name
  name: "ALEX MERCER",
  // TEMPLATE: Replace with your title/role
  title: "SOFTWARE ENGINEER",
  // TEMPLATE: Replace with your location
  location: "SAN FRANCISCO, CA",
  // TEMPLATE: Replace with your contact email
  email: "alex@example.com",
  // TEMPLATE: Replace with your GitHub username URL
  github: "https://github.com/alexmercer",
  // TEMPLATE: Replace with your LinkedIn URL (or remove the key if unused)
  linkedin: "https://linkedin.com/in/alexmercer",
  // TEMPLATE: Write a 2–4 sentence personal statement
  statement: [
    "I build systems that operate at the intersection of performance and clarity.",
    "My focus is distributed infrastructure, developer tooling, and the quiet craft of making complex things legible.",
    "Previously at Stripe and Vercel. Currently independent, working on problems I find genuinely interesting.",
  ],
  // TEMPLATE: Add 2–5 skills or focus areas shown under the statement
  tags: ["SYSTEMS DESIGN", "RUST / GO", "DISTRIBUTED SYSTEMS", "OPEN SOURCE", "DEV TOOLING"],
}

export const PROJECTS = [
  // TEMPLATE: Fill in each project object. Add or remove objects as needed.
  {
    id: "proj-01",
    // TEMPLATE: Project name (all caps recommended for aesthetic)
    name: "HYPERPLANE",
    // TEMPLATE: One-line description
    tagline: "A zero-dependency HTTP routing engine for edge runtimes",
    // TEMPLATE: 2–3 sentence description
    description:
      "Built for environments where startup time is measured in microseconds. Hyperplane compiles route trees at build time and ships a ~4 KB runtime with no allocations on the hot path.",
    // TEMPLATE: Replace with your actual GitHub repo URL
    url: "https://github.com/alexmercer/hyperplane",
    // TEMPLATE: Tech stack tags
    stack: ["RUST", "WASM", "EDGE"],
    // TEMPLATE: Short stat or badge (stars, version, etc.) — or leave empty string
    stat: "★ 1.2K",
  },
  {
    id: "proj-02",
    name: "LOGSEAM",
    tagline: "Structured log aggregation with a query DSL",
    description:
      "LogSeam ingests arbitrary log streams, enforces a schema at the boundary, and exposes a SQL-like query interface for slicing across time and service dimensions.",
    url: "https://github.com/alexmercer/logseam",
    stack: ["GO", "SQLITE", "CLI"],
    stat: "★ 340",
  },
  {
    id: "proj-03",
    name: "CARTO",
    tagline: "Terminal-first project dependency visualizer",
    description:
      "Renders your monorepo's internal dependency graph as an ASCII diagram directly in the terminal. Supports npm, pnpm, cargo, and go workspaces.",
    url: "https://github.com/alexmercer/carto",
    stack: ["TYPESCRIPT", "NODE", "TERMINAL"],
    stat: "★ 88",
  },
  {
    id: "proj-04",
    name: "VAULTFILE",
    tagline: "Encrypted secrets management for CI pipelines",
    description:
      "A single-binary secrets manager that integrates with GitHub Actions and GitLab CI. Secrets are encrypted at rest using age and never touch a third-party server.",
    url: "https://github.com/alexmercer/vaultfile",
    stack: ["RUST", "AGE", "CI/CD"],
    stat: "v0.8.1",
  },
]

export const VIDEOS = [
  // TEMPLATE: Fill in each video. Add or remove objects as needed.
  // To get the embed ID: copy the part after "v=" in a YouTube URL, e.g. youtube.com/watch?v=dQw4w9WgXcQ → "dQw4w9WgXcQ"
  {
    id: "vid-01",
    // TEMPLATE: YouTube video ID (the "v=" value from the URL)
    youtubeId: "dQw4w9WgXcQ",
    // TEMPLATE: Video title
    title: "BUILDING A ZERO-ALLOC HTTP ROUTER IN RUST",
    // TEMPLATE: Context label (talk, screencast, podcast, etc.)
    type: "CONFERENCE TALK",
    // TEMPLATE: Event or venue name
    venue: "RustConf 2024",
  },
  {
    id: "vid-02",
    youtubeId: "dQw4w9WgXcQ",
    title: "STRUCTURED LOGGING IS STILL MISUNDERSTOOD",
    type: "SCREENCAST",
    venue: "Personal Channel",
  },
  {
    id: "vid-03",
    youtubeId: "dQw4w9WgXcQ",
    title: "HOW I STRUCTURE LARGE RUST PROJECTS",
    type: "WORKSHOP",
    venue: "Systems Coffee, SF",
  },
]

export const PERSON = {
  // TEMPLATE: Replace with your name
  name: "AMOS ZHANG",
  // TEMPLATE: Replace with your title/role
  title: "SOFTWARE/ML ENGINEER",
  // TEMPLATE: Replace with your location
  location: "TORONTO, CANADA",
  // TEMPLATE: Replace with your contact email
  email: "amos.youshan@gmail.com",
  // TEMPLATE: Replace with your GitHub username URL
  github: "https://github.com/Amosz-n-g",
  // TEMPLATE: Replace with your LinkedIn URL (or remove the key if unused)
  linkedin: "https://www.linkedin.com/in/amos-zhang-2051362bb/",
  // TEMPLATE: Write a 2–4 sentence personal statement
  statement: [
    "I build tools that embrace mathematical elegance and combines it with a pragmatic focus on real-world impact. I have a particular affinity for systems that operate at the intersection of software and machine learning.",
    "I love to explore new frontier technologies and am always on the lookout for interesting problems to sink my teeth into.",
    "I'm interested to learn about system design, network protocols, distributed systems, and the theoretical aspects of computer science.",
  ],
  // TEMPLATE: Add 2–5 skills or focus areas shown under the statement
  tags: ["SYSTEMS DESIGN", "ML THEORY", "COMPUTER VISION"],
}

export const PROJECTS = [
  // TEMPLATE: Fill in each project object. Add or remove objects as needed.
  {
    id: "proj-01",
    // TEMPLATE: Project name (all caps recommended for aesthetic)
    name: "Self-Questioning Tutor",
    // TEMPLATE: One-line description
    tagline: "Helping students with ASD through metacognitive scaffolding",
    // TEMPLATE: 2–3 sentence description
    description:
      "A machine learning-based tutoring system designed to support students with Autism Spectrum Disorder (ASD) in developing their question-asking skills. The system uses natural language processing to analyze student interactions and provide personalized feedback.",
    // TEMPLATE: Replace with your actual GitHub repo URL
    url: "https://github.com/Amosz-n-g/self-questioning-tutor",
    // TEMPLATE: Tech stack tags
    stack: ["DJANGO", "FAIRSEQ"],
    // TEMPLATE: Short stat or badge (stars, version, etc.) — or leave empty string
    stat: "",
  }
]

export const VIDEOS = [
  // TEMPLATE: Fill in each video. Add or remove objects as needed.
  // To get the embed ID: copy the part after "v=" in a YouTube URL, e.g. youtube.com/watch?v=dQw4w9WgXcQ → "dQw4w9WgXcQ"
  {
    id: "vid-01",
    // TEMPLATE: YouTube video ID (the "v=" value from the URL)
    youtubeId: "WMDM8qM8wUM",
    // TEMPLATE: Video title
    title: "Difference Goggles: Easy vision tracing",
    // TEMPLATE: Context label (talk, screencast, podcast, etc.)
    type: "PORTFOLIO",
    // TEMPLATE: Event or venue name
    venue: "MIT-Maker Portfolio",
  },
  {
    id: "vid-02",
    youtubeId: "H5n2OtjETRE",
    title: "Refraction Copilot",
    type: "PORTFOLIO",
    venue: "MIT-Maker Portfolio",
  },
  {
    id: "vid-03",
    youtubeId: "rppoQIDL_C8",
    title: "Self-Questioning Tutor: Helping students with ASD through metacognitive scaffolding",
    type: "PORTFOLIO",
    venue: "MIT-Maker Portfolio",
  },
]

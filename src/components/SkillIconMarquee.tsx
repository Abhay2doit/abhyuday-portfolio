import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { sitePath } from "@/data/profile";

const tools = [
  { name: "Python", file: "python.svg" },
  { name: "React", file: "react.svg" },
  { name: "TypeScript", file: "typescript.svg" },
  { name: "AWS", file: "aws.svg" },
  { name: "Docker", file: "docker-svgrepo-com.svg" },
  { name: "Claude", file: "claude-color.svg" },
  { name: "OpenAI", file: "openai.svg" },
  { name: "Gemini", file: "gemini-color.svg" },
  { name: "Ollama", file: "ollama.svg" },
  { name: "Hugging Face", file: "huggingface-color.svg" },
  { name: "MongoDB", file: "mongodb.svg" },
  { name: "MySQL", file: "mysql.svg" },
  { name: "n8n", file: "n8n.svg" },
  { name: "JavaScript", file: "javascript.svg" },
];

const SkillIconMarquee = () => {
  const [paused, setPaused] = useState(false);
  return (
    <div className="tools-marquee" data-paused={paused}>
      <div className="tools-heading"><p>Implementation stack</p><button type="button" className="marquee-toggle" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play skills marquee" : "Pause skills marquee"}>
        {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}{paused ? "Play" : "Pause"}
      </button></div>
      <div className="tools-window">
        <div className="tools-track">
          {[false, true].map((duplicate) => <ul className="tools-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
            {tools.map((tool) => <li key={tool.name}><img src={sitePath(`/icons/${tool.file}`)} width="28" height="28" alt="" loading="lazy" /><span>{tool.name}</span></li>)}
          </ul>)}
        </div>
      </div>
    </div>
  );
};

export default SkillIconMarquee;

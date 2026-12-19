import { useState } from "react";
import { worlds } from "@/lib/orbits";
import { education, projects, skillCategories, socialLinks, workExperience } from "@/lib/data";

const resume = socialLinks.find(link => link.name === "Resume")!.url;
const projectFiles = projects.map(project => project.title.toLowerCase().replaceAll(" ", "-"));
export function projectFor(slug:string) {
  return projects[projectFiles.indexOf(slug.trim().replaceAll(" ", "-"))];
}

export const directories: Record<string, string[]> = {
  "": ["about/", "projects/", "skills/", "contact/", "resume.pdf"],
  about: ["profile", "experience"],
  projects: projectFiles,
  skills: skillCategories.map(s => s.category.toLowerCase().replace(/[^a-z0-9]+/g,"-")),
  contact: socialLinks.map(link => link.name.toLowerCase()),
};
export function resolvePath(cwd: string, path: string) {
  const parts = path.startsWith("/") || path.startsWith("~") || !cwd ? [] : [cwd];
  for (const segment of path.split("/")) {
    if (segment === "..") parts.pop();
    else if (segment && segment !== "." && segment !== "~") parts.push(segment);
  }
  return parts.join("/");
}

// Sample a shaded sphere and an inclined ring on a character grid.
function planet(phase:number) {
  return Array.from({length:11}, (_,row) => Array.from({length:29}, (_,col) => {
    const x = (col-14)/8, y = (row-5)/4;
    const z = Math.sqrt(1-x*x-y*y);
    const tilt = (phase-1.5)*.23;
    const ringY = y + x*tilt;
    const r = Math.hypot(x,ringY*4);
    if (r>1.32 && r<1.82 && (ringY>0 || isNaN(z))) return r>1.6 ? "." : "=";
    if (isNaN(z)) return " ";
    const shade = Math.max(0, z*.58 - x*.54 - y*.46);
    return ".:-=+*#%@"[Math.floor(shade*8)];
  }).join("")).join("\n");
}
function Profile({run}: {run: (value:string) => void}) {
  const [phase, setPhase] = useState(0);
  return <div className="fetch">
    <button aria-label="Rotate ASCII planet" onClick={() => setPhase((phase+1)%4)}>
      <pre aria-hidden>{planet(phase)}</pre>
    </button>
    <div><strong>Farhan Khan</strong><br/>Delhi, India
      {workExperience.slice(0,2).map(job => <div key={job.company}>{job.jobTitle} @ {job.company}</div>)}
      <button onClick={() => run("map")}>Open orbital map ↗</button>
    </div>
  </div>;
}

function fileCompletions(cwd:string, prefix:string) {
  const match = /^(cat|cd|ls) (.*\/)[^/]*$/.exec(prefix);
  if (!match) return [];
  const [,op,base] = match;
  const dir = resolvePath(cwd,base);
  if (!Object.hasOwn(directories,dir)) return [];
  return directories[dir].filter(name => op === "cat" || name.endsWith("/"))
    .map(name => [op + " " + base + name, name.endsWith("/") ? "Directory" : "Read file"]);
}

export function shellCommands(cwd:string, prefix:string) {
  return [
    ["whoami", "Profile"], ["grep", "Search work and skills"], ["find", "Search portfolio"],
    ["git log", "Work timeline"], ["uptime", "Session duration"],
    ["ls", "List files"], ["tree", "Browse all files"], ["neofetch", "Profile & ASCII planet"],
    ["cat resume", "Preview resume"], ["history", "Recent commands"], ["history -c", "Erase history"],
    ["inspect", "Engineering notes"], ["idle", "Toggle cinematic idle mode"], ["clear", "Clear output"],
    ["pwd", "Working directory"], ["cd", "Home directory"], ["cd ..", "Parent directory"], ["cd ~", "Home directory"],
    ...projectFiles.map(file => ["open " + file, "Launch project ↗"]),
    ...worlds.map(world => ["ssh " + world.moon.toLowerCase(), world.page]),

    ...Object.keys(directories).filter(Boolean).map(dir => ["cd " + (cwd ? "~/" : "") + dir, "Change directory"]),
    ...directories[cwd].filter(f => f.endsWith("/")).flatMap(f => [
      ["ls " + f, "List directory"], ["cat " + f, "Browse files"]
    ]),
    ...fileCompletions(cwd,prefix),
    ...directories[cwd].filter(f => !f.endsWith("/") && f !== "resume.pdf").map(f => ["cat " + f, "Read file"]),
  ];
}

function Search({term, run}: {term:string; run:(value:string)=>void}) {
  if (!term) return <>Try grep linux or find python.</>;
  const entries = [
    { label:"Farhan Khan", title:"Profile", command:"whoami", fields:["Delhi, India"] },
    ...education.map(edu => ({
      label:edu.institution, title:"Education", command:"about", fields:[edu.degree, edu.duration, edu.location, edu.score],
    })),
    ...workExperience.map(job => ({
      label: job.company, title: job.jobTitle, command:"git log",
      fields: [job.description, job.duration, job.location, ...(job.techStack ?? []), ...(job.highlights ?? [])],
    })),
    ...projects.map((project,i) => ({
      label: project.title, title:"Project", command:"cat ~/projects/" + projectFiles[i],
      fields: [project.description, ...(project.techStack ?? []), ...(project.highlights ?? [])],
    })),
    ...skillCategories.map((category,i) => ({
      label:category.category, title:"Skills", command:"cat ~/skills/" + directories.skills[i], fields:category.list,
    })),
    ...socialLinks.map(link => ({label:link.name,title:"Contact",command:"cat ~/contact/" + link.name.toLowerCase(),fields:[link.url]})),
  ];
  const normalize = (s:string) => s.toLowerCase().replaceAll("postgresql","postgres").replaceAll("-"," ");
  const matches = entries.filter(entry => [entry.label,entry.title,...entry.fields].some(
    field => field && normalize(field).includes(normalize(term))));
  if (!matches.length) return <>No matches for “{term}”.</>;
  return <div className="shell-hits">{matches.map(item =>
    <button key={item.label + item.title} onClick={() => run(item.command)}>
      {item.label}<small>{item.title}</small>
    </button>
  )}</div>;
}

function Uptime() {
  let start = performance.timeOrigin;
  try { start = Number(sessionStorage.getItem("starfield:start")) || start; }
  catch { /* Fall back to the current document. */ }
  const seconds = Math.max(0, Math.floor((Date.now() - start)/1000));
  return <>Session up {Math.floor(seconds / 3600)}h {Math.floor(seconds / 60)%60}m {seconds%60}s</>;
}

export default function Shell({ command, cwd, history, run }: {
  command:string; cwd:string; history:string[]; run:(value:string)=>void;
}) {
  const [op, arg=""] = command.split(/\s+/,2);
  const path = resolvePath(cwd, arg);
  const entry = (name:string, base:string) => {
    const file = name.endsWith("/") ? "cd " : "cat ";
    return <button key={name} onClick={() => run(file + "~/" + base + name)}>{name}</button>;
  };
  if (op === "grep" || op === "find") return <Search term={command.slice(op.length).trim()} run={run}/>;
  if (op === "uptime") return <Uptime/>;
  if (op === "whoami") return <Profile run={run}/>;
  if (command === "git log") return <ol className="work-log">
    {workExperience.map(job => <li key={job.company}>
      <small>{job.duration}</small>
      <strong>{job.company}</strong>
      <div>{job.jobTitle}</div>
    </li>)}
  </ol>;
  if (op === "tree") return <div className="file-tree">~
    {directories[""].map(name => <div key={name}>
      ├─ {entry(name,"")}
      {directories[name.slice(0,-1)]?.map(file => <div key={file}>│　 └─ {entry(file,name)}</div>)}
    </div>)}
  </div>;
  if (op === "pwd") return <>/{cwd}</>;
  if (op === "ls" || op === "cd" || (op === "cat" && arg && Object.hasOwn(directories,path))) {
    const dir = op === "cd" ? cwd : path;
    return Object.hasOwn(directories,dir) ? <div className="file-list">
      {dir && <button onClick={() => run("cd ~")}>../</button>}
      {directories[dir].map(name => entry(name,dir ? dir + "/" : ""))}
    </div> : <>No such directory.</>;
  }
  if (op === "history") return <div className="history">{history.map((line,i) =>
    <button key={i} onClick={() => run(line)}>{i+1}　{line}</button>)}</div>;
  if (command === "man starfield") return <dl>
    {[
      ["map","Choose a moon to fly to its page. Pause the orbits or use the fixed controls."],
      ["tree","Browse files. Use cd projects, then cat ghost. Use cd .. to return."],
      ["grep linux","Search roles, projects and skills. Try find python."],
      ["git log","Browse the work timeline."],
      ["ssh callisto","Fly home. Tab completes moon names, project names and file paths."],
      ["history","Recent commands are saved on this device. Run history -c to erase them."],
      ["neofetch","Tap the ASCII planet to rotate it."],
      ["warp","Hold an empty part of the page to accelerate. Release to slow down."],
      ["blackhole","Drag or use the arrow keys to orbit. Hold to cross. Share the URL for this view or the map."],
      ["idle","Toggle an unobstructed view after 90 seconds away. Move, tap or press a key to return."],
      ["inspect","See how the planets, starfield and event horizon work."],
      ["help","Open with / or Ctrl + K. Tab completes, Enter runs, Escape closes."],
    ].map(([name,hint]) => <div key={name}><dt><button onClick={() => run(name)}>{name}</button></dt><dd>{hint}</dd></div>)}
  </dl>;
  if (op === "neofetch" || path === "about/profile") return <Profile run={run}/>;
  if (path === "about/experience") return <>{workExperience.map(job =>
    <div key={job.company}>{job.company} · {job.jobTitle}<br/>{job.duration}</div>)}</>;
  if (["resume","resume.pdf"].includes(arg) || path === "resume.pdf") return <>
    <a href={resume} target="_blank" rel="noopener noreferrer">Open resume PDF ↗</a>
    <object data={resume} type="application/pdf" className="resume-view" aria-label="Resume preview">
      <a href={resume}>View PDF</a>
    </object>
  </>;
  const [dir,file] = path.split("/");
  const index = Object.hasOwn(directories,dir) ? directories[dir].indexOf(file) : -1;
  if (index >= 0 && path.split("/").length === 2) {
    if (dir === "projects") {
      const project = projects[index];
      return <><a href={project.url} target="_blank" rel="noopener noreferrer">{project.title} ↗</a>
        <div>{project.description}</div><div>{project.techStack?.join(" · ")}</div></>;
    }
    if (dir === "skills") return <>{skillCategories[index].list.join(" · ")}</>;
    if (dir === "contact") return <a href={socialLinks[index].url}>{socialLinks[index].name} ↗</a>;
  }
  return <>No such file. Try ls.</>;
}

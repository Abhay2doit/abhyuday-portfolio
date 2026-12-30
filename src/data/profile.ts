export const BASE_PATH = "/abhyuday-portfolio";
export const SITE_URL = `https://abhay2doit.github.io${BASE_PATH}/`;
export const profile = {
  name: "Abhyuday Bhadauriya",
  role: "Customer Engineer, APAC",
  company: "Cresta",
  clients: ["DoorDash", "SoFi", "Uber", "Harvey", "Meta", "Netflix", "Western Union"],
  location: "Bengaluru, India",
  linkedin: "https://www.linkedin.com/in/abhyuday-bhadauriya-softwareengineer/",
  github: "https://github.com/Abhay2doit",
  email: "abhyudaysb@outlook.com",
  description: "Customer Engineer, APAC at Cresta, based in Bengaluru. I build applied AI systems and enterprise integrations from the first customer conversation through production rollout.",
};
export const sitePath = (path = "/") => `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
export const siteUrl = (path = "/") => new URL(path.replace(/^\//, ""), SITE_URL).href;

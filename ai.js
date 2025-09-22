function getAIResponse(input){
  input = input.toLowerCase();
  if(input.includes("skills")) return "Akshitha is skilled in Python, ML, DL, ReactJS, and Cybersecurity.";
  if(input.includes("education")) return "B.Tech in AI & Data Science with certifications in AI and Cybersecurity.";
  if(input.includes("projects")) return "Projects: Facial Recognition License Verification, Retinal Disease Detection with XAI, Predictive Analytics for Kidney Transplant.";
  if(input.includes("leadership")) return "Led AI projects, presented research at ICACC, guided peers in technical projects.";
  if(input.includes("contact")) return "Reach out via email or LinkedIn. Links are on the Contact page.";
  return "Ask about Akshitha's skills, education, projects, or leadership for more info!";
}


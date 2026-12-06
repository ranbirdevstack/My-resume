document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const messages = document.getElementById('messages');
  const suggestions = document.querySelectorAll('.suggestions button');
  const historyKey = 'ranbir-portfolio-chat-v1';
  const repoCacheKey = 'ranbir-public-repos-cache-v1';
  const githubUsername = 'ranbirdevstack';
  let lastTopic = null;

  const topics = {
    about: { patterns: [/\b(hello|hi|hey|namaste)\b/i, /who are you|about ranbir|about you|tell me about ranbir/i], text: "Ranbir Pratap Singh Bhatia is an aspiring software engineer and full-stack developer based in Varanasi, India. He enjoys building useful, responsive web applications and learning by creating projects." },
    projects: { patterns: [/\b(projects?|portfolio|work)\b/i], text: "Ranbir’s featured projects are World Explorer, a full-stack travel listing platform with 32+ destination listings, and SwasthyaSetu, a connected rural healthcare platform.", links: [{ label: 'World Explorer demo', href: 'https://wanderlust-trsr.onrender.com/listing' }, { label: 'SwasthyaSetu demo', href: 'https://swasthyasetu-5e8i.vercel.app/' }] },
    swasthyasetu: { patterns: [/swasthya|health|healthcare|medical|rural care/i], text: "SwasthyaSetu is a connected-care platform designed to improve rural healthcare. Its pillars include a continuous patient care journey, real-time facility capacity and medicine stock visibility, support for frontline workers, and accountable referrals and follow-ups.", links: [{ label: 'Open SwasthyaSetu demo', href: 'https://swasthyasetu-5e8i.vercel.app/' }, { label: 'View repository', href: 'https://github.com/ranbirdevstack/Swasthyasetu' }] },
    worldExplorer: { patterns: [/world explorer|travel|wanderlust|destination|listing platform/i], text: "World Explorer is a full-stack travel listing platform featuring 32+ destinations. It includes CRUD operations, authentication, role-based access, responsive interfaces, and RESTful API integration.", links: [{ label: 'Open World Explorer', href: 'https://wanderlust-trsr.onrender.com/listing' }] },
    skills: { patterns: [/\b(skill|skills|technology|technologies|tech stack|language|tools)\b/i], text: "Ranbir works with Java, C, JavaScript, HTML, CSS, Bootstrap, React, Node.js, Express, MongoDB, and MySQL. He also uses Git, GitHub, and VS Code." },
    experience: { patterns: [/experience|intern|ibm|career/i], text: "Ranbir completed the IBM Skills Network Web & Mobile Development Virtual Internship from September to November 2025." },
    education: { patterns: [/education|college|degree|study|studying|school|bca/i], text: "Ranbir is pursuing a Bachelor of Computer Applications (BCA) at Microtek College of Management and Technology, from 2024 to 2027." },
    achievements: { patterns: [/hackathon|achievement|award|rank|extracurricular/i], text: "Ranbir secured 3rd rank in the Internal Hackathon 2026 and has developed and deployed full-stack web applications." },
    contact: { patterns: [/contact|email|hire|reach|talk|linkedin|github/i], text: "You can reach Ranbir by email, connect on LinkedIn, or explore his GitHub profile.", links: [{ label: 'Send email', href: 'mailto:ranbirpratapsinghbhatia@gmail.com' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ranbir-pratap-singh-bhatia-698a29319/' }, { label: 'GitHub', href: 'https://github.com/ranbirdevstack' }] },
    location: { patterns: [/location|where.*(live|from|based)|varanasi/i], text: "Ranbir is based in Varanasi, Uttar Pradesh, India." },
    help: { patterns: [/\b(help|options|what can you|what can i ask|topics)\b/i], text: "Ask me about Ranbir’s projects, GitHub repositories, skills, internship, education, achievements, or contact details." }
  };

  const repositoryPattern = /\b(repo|repos|repositories|repository|github)\b/i;
  const followUpPatterns = [/\b(tell me more|more details|more about it|go on|continue|elaborate|explain more)\b/i, /^(and\s+)?(what about|more|details|link|demo|source code)\??$/i];

  function safeLoadHistory() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(historyKey) || '[]');
      return Array.isArray(saved) ? saved.slice(-30) : [];
    } catch { return []; }
  }

  function addMessage(text, sender, links = [], save = true) {
    const row = document.createElement('div');
    row.className = `message ${sender === 'user' ? 'user-message' : 'bot-message'}`;
    if (sender !== 'user') {
      const avatar = document.createElement('div'); avatar.className = 'message-avatar'; avatar.textContent = 'R'; row.append(avatar);
    }
    const bubble = document.createElement('div'); bubble.className = 'bubble';
    const paragraph = document.createElement('p'); paragraph.textContent = text; bubble.append(paragraph);
    links.forEach(({ label, href }) => { const link = document.createElement('a'); link.href = href; link.textContent = label; if (href.startsWith('http')) { link.target = '_blank'; link.rel = 'noopener noreferrer'; } link.style.display = 'inline-block'; link.style.margin = '8px 10px 0 0'; bubble.append(link); });
    const time = document.createElement('time'); time.textContent = new Intl.DateTimeFormat([], { hour: 'numeric', minute: '2-digit' }).format(new Date()); bubble.append(time); row.append(bubble); messages.append(row); messages.scrollTop = messages.scrollHeight;
    if (save) {
      const history = safeLoadHistory(); history.push({ text, sender, links, at: Date.now() });
      try { sessionStorage.setItem(historyKey, JSON.stringify(history.slice(-30))); } catch {}
    }
  }

  async function fetchPublicRepos() {
    try {
      const cached = JSON.parse(sessionStorage.getItem(repoCacheKey) || 'null');
      if (cached && Date.now() - cached.savedAt < 5 * 60 * 1000 && Array.isArray(cached.repos)) return cached.repos;
    } catch {}

    const repos = [];
    for (let page = 1; page <= 10; page++) {
      const response = await fetch(`https://api.github.com/users/${githubUsername}/repos?type=owner&sort=updated&per_page=100&page=${page}`, { headers: { Accept: 'application/vnd.github+json' } });
      if (!response.ok) throw new Error(response.status === 403 || response.status === 429 ? 'GitHub rate limit reached' : `GitHub returned ${response.status}`);
      const pageRepos = await response.json();
      if (!Array.isArray(pageRepos)) throw new Error('Unexpected GitHub response');
      repos.push(...pageRepos);
      if (pageRepos.length < 100) break;
    }
    try { sessionStorage.setItem(repoCacheKey, JSON.stringify({ repos, savedAt: Date.now() })); } catch {}
    return repos;
  }

  async function repositoryReply(question) {
    try {
      const repos = await fetchPublicRepos();
      const names = repos.map(repo => repo.name).sort((a, b) => a.localeCompare(b));
      lastTopic = 'githubRepos';
      const wantsCount = /\b(how many|count|number|total)\b/i.test(question);
      if (wantsCount) {
        return { text: `Ranbir currently has ${names.length} public GitHub repositories.`, links: [{ label: 'View all repositories', href: `https://github.com/${githubUsername}?tab=repositories` }] };
      }
      return { text: `GitHub currently lists ${names.length} public repositories:\n\n${names.map((name, index) => `${index + 1}. ${name}`).join('\n')}`, links: [{ label: 'Open GitHub profile', href: `https://github.com/${githubUsername}?tab=repositories` }] };
    } catch (error) {
      return { text: `I couldn’t load the live repository data right now (${error.message}). Please try again later or open Ranbir’s GitHub profile directly.`, links: [{ label: 'Open GitHub profile', href: `https://github.com/${githubUsername}?tab=repositories` }] };
    }
  }

  function findTopic(question) { return Object.entries(topics).find(([, topic]) => topic.patterns.some(pattern => pattern.test(question))); }

  async function createReply(question) {
    if (repositoryPattern.test(question)) return repositoryReply(question);
    const found = findTopic(question);
    if (found) { const [topicKey, topic] = found; lastTopic = topicKey; return topic; }
    const isFollowUp = followUpPatterns.some(pattern => pattern.test(question.trim()));
    if (isFollowUp && lastTopic && topics[lastTopic]) { const topic = topics[lastTopic]; return { text: topic.text, links: topic.links || [] }; }
    if (/\b(thanks|thank you|thx)\b/i.test(question)) return { text: 'You’re welcome! Want to know about a project, skills, experience, education, or contact details?' };
    if (/\b(bye|goodbye|see you)\b/i.test(question)) return { text: 'Thanks for stopping by! You can email Ranbir at ranbirpratapsinghbhatia@gmail.com.' };
    return { text: "I don’t have a predefined answer for that yet. Try asking about projects, GitHub repositories, skills, internship, education, achievements, or contact details." };
  }

  function replyTo(question) {
    addMessage(question, 'user');
    const typing = document.createElement('div'); typing.className = 'message bot-message typing'; typing.setAttribute('aria-label', 'Bot is typing'); typing.innerHTML = '<div class="message-avatar">R</div><div class="bubble" aria-hidden="true"><i></i><i></i><i></i></div>'; messages.append(typing); messages.scrollTop = messages.scrollHeight;
    window.setTimeout(async () => { typing.remove(); const answer = await createReply(question); addMessage(answer.text, 'bot', answer.links || []); }, 350);
  }

  const history = safeLoadHistory();
  if (history.length === 0) {
    // The static chat greeting in chat.html is kept; no duplicate greeting is restored.
  } else {
    history.forEach(item => addMessage(item.text, item.sender, item.links || [], false));
  }

  form.addEventListener('submit', event => { event.preventDefault(); const question = input.value.trim(); if (!question) return; input.value = ''; replyTo(question); input.focus(); });
  suggestions.forEach(button => button.addEventListener('click', () => replyTo(button.dataset.question)));
});

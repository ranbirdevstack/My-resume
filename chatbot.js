document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const messages = document.getElementById('messages');
  const suggestions = document.querySelectorAll('.suggestions button');
  const historyKey = 'ranbir-portfolio-chat-v1';
  let lastTopic = null;

  const repositories = [
    { name: 'minor-project', languages: 'Java', href: 'https://github.com/ranbirdevstack/minor-project/tree/main/medicalappointmentandprescription' },
    { name: 'Swasthyasetu', languages: 'JavaScript · CSS', href: 'https://github.com/ranbirdevstack/Swasthyasetu' },
    { name: 'WorldExplorer', languages: 'JavaScript · EJS · CSS', href: 'https://github.com/ranbirdevstack/WorldExplorer' },
    { name: 'My-resume', languages: 'JavaScript · HTML', href: 'https://github.com/ranbirdevstack/My-resume' },
    { name: 'pitch-forge', languages: 'CSS · JavaScript · HTML', href: 'https://github.com/ranbirdevstack/pitch-forge' },
    { name: 'spentwise', languages: 'JavaScript · CSS · HTML', href: 'https://github.com/ranbirdevstack/spentwise' },
    { name: 'Spider-it', languages: 'CSS · HTML · JavaScript', href: 'https://github.com/ranbirdevstack/Spider-it' },
    { name: 'Greenwood-website', languages: 'HTML · JavaScript', href: 'https://github.com/ranbirdevstack/Greenwood-website' }
  ];

  const repositoryPattern = /\b(repo|repos|repositories|repository|github)\b/i;
  const topics = {
    about: {
      patterns: [/\b(hello|hi|hey|namaste)\b/i, /who are you|about ranbir|about you|tell me about ranbir/i],
      text: 'Ranbir Pratap Singh Bhatia is an aspiring software engineer and full-stack developer based in Varanasi, India. He enjoys building useful, responsive web applications and learning by creating projects.'
    },
    projects: {
      patterns: [/\b(projects?|portfolio|work)\b/i],
      text: 'Ranbir’s featured projects are World Explorer, a full-stack travel listing platform with 32+ destination listings, and SwasthyaSetu, a connected rural healthcare platform. He has additional projects on GitHub as well.',
      links: [
        { label: 'World Explorer demo', href: 'https://wanderlust-trsr.onrender.com/listing' },
        { label: 'WorldExplorer GitHub', href: 'https://github.com/ranbirdevstack/WorldExplorer' },
        { label: 'SwasthyaSetu demo', href: 'https://swasthyasetu-5e8i.vercel.app/' },
        { label: 'Swasthyasetu GitHub', href: 'https://github.com/ranbirdevstack/Swasthyasetu' },
        { label: 'See all listed repositories', href: 'https://github.com/ranbirdevstack?tab=repositories' }
      ]
    },
    swasthyasetu: {
      patterns: [/swasthya|health|healthcare|medical|rural care/i],
      text: 'SwasthyaSetu is a connected-care platform designed to improve rural healthcare. Its pillars include a continuous patient care journey, real-time facility capacity and medicine stock visibility, support for frontline workers, and accountable referrals and follow-ups.',
      links: [
        { label: 'Visit the SwasthyaSetu demo', href: 'https://swasthyasetu-5e8i.vercel.app/' },
        { label: 'View its GitHub repository', href: 'https://github.com/ranbirdevstack/Swasthyasetu' }
      ]
    },
    worldExplorer: {
      patterns: [/world explorer|worldexplorer|travel|wanderlust|destination|listing platform/i],
      text: 'World Explorer is a full-stack travel listing platform featuring 32+ destinations. It includes CRUD operations, user authentication, role-based access, responsive interfaces, and REST API integration.',
      links: [
        { label: 'Visit World Explorer', href: 'https://wanderlust-trsr.onrender.com/listing' },
        { label: 'View its GitHub repository', href: 'https://github.com/ranbirdevstack/WorldExplorer' }
      ]
    },
    skills: {
      patterns: [/\b(skill|skills|technology|technologies|tech stack|language|tools)\b/i],
      text: 'Ranbir works with Java, C, JavaScript, HTML, CSS, Bootstrap, React, Node.js, Express, MongoDB, and MySQL. He also uses Git, GitHub, and VS Code.'
    },
    experience: {
      patterns: [/experience|intern|ibm|career|acceso|lastbencher/i],
      text: 'Ranbir’s experience includes Backend App Developer at Acceso (October–Present), Web Developer at LastBencher Associations (August–October), and the IBM Skills Network Web & Mobile Development Virtual Internship (September–November 2025).'
    },
    education: {
      patterns: [/education|college|degree|study|studying|school|bca/i],
      text: 'Ranbir is pursuing a Bachelor of Computer Applications (BCA) at Microtek College of Management and Technology, from 2024 to 2027. He completed Class X and XII at St. John’s BLW.'
    },
    achievements: {
      patterns: [/hackathon|achievement|award|rank|extracurricular/i],
      text: 'Ranbir secured 3rd rank in the Internal Hackathon 2026 and has developed and deployed full-stack web applications.'
    },
    contact: {
      patterns: [/contact|email|hire|reach|talk|linkedin/i],
      text: 'You can reach Ranbir by email, connect on LinkedIn, or explore his GitHub profile.',
      links: [
        { label: 'Send an email', href: 'mailto:ranbirpratapsinghbhatia@gmail.com' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ranbir-pratap-singh-bhatia-698a29319/' },
        { label: 'GitHub', href: 'https://github.com/ranbirdevstack' }
      ]
    },
    location: {
      patterns: [/location|where.*(live|from|based)|varanasi/i],
      text: 'Ranbir is based in Varanasi, Uttar Pradesh, India.'
    },
    help: {
      patterns: [/\b(help|options|what can you|what can i ask|topics)\b/i],
      text: 'Ask about Ranbir’s background, projects, GitHub repositories, skills, work experience, internship, education, achievements, or contact details.'
    }
  };

  const followUpPatterns = [/\b(tell me more|more details|more about it|go on|continue|elaborate|explain more)\b/i, /^(and\s+)?(what about|more|details|link|demo|source code)\??$/i];

  function safeLoadHistory() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(historyKey) || '[]');
      return Array.isArray(saved) ? saved.slice(-30) : [];
    } catch {
      return [];
    }
  }

  function addMessage(text, sender, links = [], save = true) {
    const row = document.createElement('div');
    row.className = `message ${sender === 'user' ? 'user-message' : 'bot-message'}`;
    if (sender !== 'user') {
      const avatar = document.createElement('div');
      avatar.className = 'message-avatar';
      avatar.textContent = 'R';
      row.append(avatar);
    }
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    bubble.append(paragraph);
    links.forEach(({ label, href }) => {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = label;
      if (href.startsWith('http')) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      link.style.display = 'inline-block';
      link.style.margin = '8px 10px 0 0';
      bubble.append(link);
    });
    const time = document.createElement('time');
    time.textContent = new Intl.DateTimeFormat([], { hour: 'numeric', minute: '2-digit' }).format(new Date());
    bubble.append(time);
    row.append(bubble);
    messages.append(row);
    messages.scrollTop = messages.scrollHeight;

    if (save) {
      const history = safeLoadHistory();
      history.push({ text, sender, links, at: Date.now() });
      try {
        sessionStorage.setItem(historyKey, JSON.stringify(history.slice(-30)));
      } catch {
        // Chat remains functional if browser storage is unavailable.
      }
    }
  }

  function repositoryReply(question) {
    lastTopic = 'repositories';
    if (/\b(how many|count|number|total)\b/i.test(question)) {
      return {
        text: `The portfolio currently includes ${repositories.length} listed public repositories. This saved list does not make a live GitHub API request.`,
        links: [{ label: 'Open all repositories on GitHub', href: 'https://github.com/ranbirdevstack?tab=repositories' }]
      };
    }
    return {
      text: `Here are ${repositories.length} repositories and their languages, based on the saved portfolio data:\n${repositories.map((repo, index) => `${index + 1}. ${repo.name} — ${repo.languages}`).join('\n')}`,
      links: repositories.map(repo => ({ label: repo.name, href: repo.href }))
    };
  }

  function findTopic(question) {
    return Object.entries(topics).find(([, topic]) => topic.patterns.some(pattern => pattern.test(question)));
  }

  function createReply(question) {
    if (repositoryPattern.test(question)) return repositoryReply(question);

    const found = findTopic(question);
    if (found) {
      const [topicKey, topic] = found;
      lastTopic = topicKey;
      return topic;
    }

    const isFollowUp = followUpPatterns.some(pattern => pattern.test(question.trim()));
    if (isFollowUp && lastTopic && lastTopic === 'repositories') {
      return repositoryReply('list repositories');
    }
    if (isFollowUp && lastTopic && topics[lastTopic]) {
      const topic = topics[lastTopic];
      return { text: topic.text, links: topic.links || [] };
    }

    if (/\b(thanks|thank you|thx)\b/i.test(question)) {
      return { text: 'You’re welcome! Want to know about projects, skills, experience, education, or contact details?' };
    }
    if (/\b(bye|goodbye|see you)\b/i.test(question)) {
      return { text: 'Thanks for stopping by! You can email Ranbir at ranbirpratapsinghbhatia@gmail.com.' };
    }
    return { text: 'I don’t have a predefined answer for that yet. Try asking about projects, GitHub repositories, skills, work experience, education, achievements, or contact details.' };
  }

  function replyTo(question) {
    addMessage(question, 'user');
    const typing = document.createElement('div');
    typing.className = 'message bot-message typing';
    typing.setAttribute('aria-label', 'Bot is typing');
    typing.innerHTML = '<div class="message-avatar">R</div><div class="bubble" aria-hidden="true"><i></i><i></i><i></i></div>';
    messages.append(typing);
    messages.scrollTop = messages.scrollHeight;
    window.setTimeout(() => {
      typing.remove();
      const answer = createReply(question);
      addMessage(answer.text, 'bot', answer.links || []);
    }, 350);
  }

  safeLoadHistory().forEach(item => addMessage(item.text, item.sender, item.links || [], false));

  form.addEventListener('submit', event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = '';
    replyTo(question);
    input.focus();
  });

  suggestions.forEach(button => button.addEventListener('click', () => replyTo(button.dataset.question)));
});

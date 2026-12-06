document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const messages = document.getElementById('messages');
  const suggestions = document.querySelectorAll('.suggestions button');
  const historyKey = 'ranbir-portfolio-chat-v1';
  let lastTopic = null;

  const repositories = [
    {
      name: 'minor-project',
      languages: 'Java',
      description: 'A Java-based medical appointment and prescription application. The project includes appointment scheduling and prescription management workflows.',
      href: 'https://github.com/ranbirdevstack/minor-project/tree/main/medicalappointmentandprescription'
    },
    {
      name: 'Swasthyasetu',
      languages: 'JavaScript · CSS',
      description: 'A rural healthcare connected-care platform focused on patient journeys, medicine and facility visibility, frontline worker support, referrals, and follow-ups.',
      href: 'https://github.com/ranbirdevstack/Swasthyasetu'
    },
    {
      name: 'WorldExplorer',
      languages: 'JavaScript · EJS · CSS',
      description: 'A full-stack travel listing platform with more than 32 destinations, CRUD operations, authentication, role-based access, REST APIs, and a responsive interface.',
      href: 'https://github.com/ranbirdevstack/WorldExplorer'
    },
    {
      name: 'My-resume',
      languages: 'JavaScript · HTML',
      description: 'Ranbir’s personal portfolio and resume website, featuring projects, skills, experience, education, achievements, contact details, and an interactive chatbot.',
      href: 'https://github.com/ranbirdevstack/My-resume'
    },
    {
      name: 'pitch-forge',
      languages: 'CSS · JavaScript · HTML',
      description: 'A startup pitching and idea presentation web project designed to help present, organize, and showcase pitch content through a polished interface.',
      href: 'https://github.com/ranbirdevstack/pitch-forge'
    },
    {
      name: 'spentwise',
      languages: 'JavaScript · CSS · HTML',
      description: 'A personal expense tracking web application for recording and reviewing spending, with an interactive and responsive browser interface.',
      href: 'https://github.com/ranbirdevstack/spentwise'
    },
    {
      name: 'Spider-it',
      languages: 'CSS · HTML · JavaScript',
      description: 'A responsive web interface project built with HTML, CSS, and JavaScript. It demonstrates layout, navigation, styling, and interactive frontend behavior.',
      href: 'https://github.com/ranbirdevstack/Spider-it'
    },
    {
      name: 'Greenwood-website',
      languages: 'HTML · JavaScript',
      description: 'A Greenwood website project built with HTML and JavaScript, including an externally hosted deployed web experience.',
      href: 'https://github.com/ranbirdevstack/Greenwood-website'
    }
  ];

  const repositoryPattern = /\b(repo|repos|repositories|repository|github)\b/i;
  const topics = {
    about: {
      patterns: [/\b(hello|hi|hey|namaste)\b/i, /who are you|about ranbir|about you|tell me about ranbir/i],
      text: 'Ranbir Pratap Singh Bhatia is an aspiring software engineer and full-stack developer based in Varanasi, India. He enjoys building useful, responsive web applications and learning by creating projects.'
    },
    projects: {
      patterns: [/\b(projects?|portfolio|work)\b/i],
      text: 'Ranbir’s featured projects are World Explorer and SwasthyaSetu. World Explorer is a full-stack travel listing platform with 32+ destinations. SwasthyaSetu is a rural healthcare connected-care platform. He also has several smaller web and Java projects on GitHub.',
      links: [
        { label: 'World Explorer demo', href: 'https://wanderlust-trsr.onrender.com/listing' },
        { label: 'WorldExplorer GitHub', href: 'https://github.com/ranbirdevstack/WorldExplorer' },
        { label: 'SwasthyaSetu demo', href: 'https://swasthyasetu-5e8i.vercel.app/' },
        { label: 'Swasthyasetu GitHub', href: 'https://github.com/ranbirdevstack/Swasthyasetu' }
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
    minorProject: {
      patterns: [/minor[- ]?project|medical appointment|prescription/i],
      text: 'minor-project is a Java application for medical appointment and prescription workflows. It demonstrates backend-oriented logic for scheduling appointments and managing prescriptions.' ,
      links: [{ label: 'Open minor-project', href: 'https://github.com/ranbirdevstack/minor-project/tree/main/medicalappointmentandprescription' }]
    },
    spentwise: {
      patterns: [/spentwise|expense tracker|expense tracking|spending/i],
      text: 'spentwise is a personal expense tracking web application built with JavaScript, HTML, and CSS. It provides an interface for recording and reviewing spending.',
      links: [
        { label: 'Visit spentwise', href: 'https://spentwise-five.vercel.app' },
        { label: 'Open spentwise GitHub', href: 'https://github.com/ranbirdevstack/spentwise' }
      ]
    },
    pitchForge: {
      patterns: [/pitch[- ]?forge|startup pitch|pitch presentation/i],
      text: 'pitch-forge is a startup pitch presentation web project built with HTML, CSS, and JavaScript. It provides a polished interface for presenting and organizing pitch content.',
      links: [
        { label: 'Visit pitch-forge', href: 'https://pitch-forge-oudo.vercel.app' },
        { label: 'Open pitch-forge GitHub', href: 'https://github.com/ranbirdevstack/pitch-forge' }
      ]
    },
    spiderIt: {
      patterns: [/spider[- ]?it/i],
      text: 'Spider-it is a responsive frontend project built with HTML, CSS, and JavaScript. It demonstrates web layout, navigation, styling, and interactive behavior.',
      links: [
        { label: 'Visit Spider-it', href: 'https://spider-it.vercel.app' },
        { label: 'Open Spider-it GitHub', href: 'https://github.com/ranbirdevstack/Spider-it' }
      ]
    },
    greenwood: {
      patterns: [/greenwood|greenwood website/i],
      text: 'Greenwood-website is a web project built with HTML and JavaScript. It is deployed through a Google Apps Script web application endpoint.',
      links: [
        { label: 'Visit Greenwood-website', href: 'https://script.google.com/macros/s/AKfycbx6lQwxIX_kPOxlZPecyVHrqRlwa_eJft0VsQIDmCY/dev' },
        { label: 'Open Greenwood GitHub', href: 'https://github.com/ranbirdevstack/Greenwood-website' }
      ]
    },
    resume: {
      patterns: [/my[- ]?resume|portfolio website|ranbir portfolio/i],
      text: 'My-resume is Ranbir’s personal portfolio website, built with HTML, CSS, and JavaScript. It includes an interactive chatbot, project information, skills, experience, education, achievements, and contact links.',
      links: [
        { label: 'Visit portfolio', href: 'https://ranbirdevstack.github.io/My-resume/' },
        { label: 'Open portfolio GitHub', href: 'https://github.com/ranbirdevstack/My-resume' }
      ]
    },
    skills: {
      patterns: [/\b(skill|skills|technology|technologies|tech stack|language|tools)\b/i],
      text: 'Ranbir works with Java, C, JavaScript, HTML, CSS, Bootstrap, React, Node.js, Express, MongoDB, and MySQL. He also uses Git, GitHub, EJS, and VS Code.'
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
      } catch {}
    }
  }

  function repositoryReply(question) {
    lastTopic = 'repositories';
    const lowerQuestion = question.toLowerCase();

    if (/\b(how many|count|number|total)\b/i.test(question)) {
      return {
        text: `Ranbir has ${repositories.length} listed public repositories in the portfolio data.`,
        links: [{ label: 'Open all repositories on GitHub', href: 'https://github.com/ranbirdevstack?tab=repositories' }]
      };
    }

    const matchedRepository = repositories.find(repo =>
      lowerQuestion.includes(repo.name.toLowerCase()) ||
      (repo.name === 'Swasthyasetu' && /swasthya|health/.test(lowerQuestion)) ||
      (repo.name === 'WorldExplorer' && /world explorer|wanderlust|travel/.test(lowerQuestion))
    );

    if (matchedRepository) {
      return {
        text: `${matchedRepository.name}\n\n${matchedRepository.description}\n\nLanguages and technologies: ${matchedRepository.languages}.`,
        links: [{ label: `Open ${matchedRepository.name} on GitHub`, href: matchedRepository.href }]
      };
    }

    return {
      text: `Here are ${repositories.length} repository details:\n${repositories.map((repo, index) => `${index + 1}. ${repo.name} — ${repo.description}`).join('\n')}`,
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
    if (isFollowUp && lastTopic && lastTopic === 'repositories') return repositoryReply('list repositories');
    if (isFollowUp && lastTopic && topics[lastTopic]) {
      const topic = topics[lastTopic];
      return { text: topic.text, links: topic.links || [] };
    }

    if (/\b(thanks|thank you|thx)\b/i.test(question)) return { text: 'You’re welcome! Want to know about a project, skills, experience, education, or GitHub repositories?' };
    if (/\b(bye|goodbye|see you)\b/i.test(question)) return { text: 'Thanks for stopping by! You can email Ranbir at ranbirpratapsinghbhatia@gmail.com.' };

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

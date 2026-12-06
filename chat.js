document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const messages = document.getElementById('messages');
  const suggestions = document.querySelectorAll('.suggestions button');

  const answers = [
    { match: /hello|hi\b|hey|namaste|who are you|about ranbir|about you/i, text: "Hi! I’m Ranbir’s portfolio bot. Ranbir Pratap Singh Bhatia is an aspiring software engineer and full-stack developer based in Varanasi, India. He enjoys building useful, responsive web applications." },
    { match: /project|work|portfolio/i, text: "Ranbir’s featured projects are World Explorer, a full-stack travel listing platform with 32+ destinations, and SwasthyaSetu, a connected rural healthcare platform. SwasthyaSetu focuses on continuous patient care, facility capacity, frontline-worker support, and referral follow-ups.", links: [{ label: 'Open World Explorer', href: 'https://wanderlust-trsr.onrender.com/listing' }, { label: 'Open SwasthyaSetu demo', href: 'https://swasthyasetu-5e8i.vercel.app/' }] },
    { match: /swasthya|health|healthcare|medical/i, text: "SwasthyaSetu is a connected-care platform designed to improve rural healthcare. Its pillars include a continuous patient care journey, real-time facility capacity and medicine stock visibility, support for frontline workers, and accountable referrals and follow-ups.", links: [{ label: 'Visit the SwasthyaSetu demo', href: 'https://swasthyasetu-5e8i.vercel.app/' }, { label: 'View its GitHub repository', href: 'https://github.com/ranbirdevstack/Swasthyasetu' }] },
    { match: /world explorer|travel|wanderlust/i, text: "World Explorer is a full-stack travel listing platform featuring 32+ destinations. It includes CRUD operations, user authentication, role-based access, responsive interfaces, and RESTful API integration. Built with MongoDB, Express.js, EJS, and Node.js.", links: [{ label: 'Visit World Explorer', href: 'https://wanderlust-trsr.onrender.com/listing' }] },
    { match: /skill|technology|tech stack|language|tools/i, text: "Ranbir works with Java, C, JavaScript, HTML, CSS, Bootstrap, React, Node.js, Express, MongoDB, and MySQL. He also uses Git, GitHub, and VS Code, and is interested in APIs, authentication, and full-stack development." },
    { match: /experience|intern|ibm|career/i, text: "Ranbir completed the IBM Skills Network Web & Mobile Development Virtual Internship from September to November 2025, gaining structured training and exposure to modern development workflows." },
    { match: /education|college|degree|study|studying/i, text: "Ranbir is pursuing a Bachelor of Computer Applications (BCA) at Microtek College of Management and Technology, from 2024 to 2027. He completed Class X and XII at St. John’s BLW." },
    { match: /contact|email|hire|reach|talk|linkedin/i, text: "You can reach Ranbir by email at ranbirpratapsinghbhatia@gmail.com, connect on LinkedIn, or explore his GitHub profile.", links: [{ label: 'Send an email', href: 'mailto:ranbirpratapsinghbhatia@gmail.com' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ranbir-pratap-singh-bhatia-698a29319/' }, { label: 'GitHub', href: 'https://github.com/ranbirdevstack' }] },
    { match: /location|where.*(live|from)|varanasi/i, text: "Ranbir is based in Varanasi, Uttar Pradesh, India." },
    { match: /hackathon|achievement|award|rank/i, text: "Ranbir secured 3rd rank in the Internal Hackathon 2026 and has developed and deployed full-stack web applications." },
    { match: /help|what can|options|ask/i, text: "You can ask me about Ranbir’s projects (including SwasthyaSetu), skills, internship, education, achievements, or contact details. Try one of the quick-question buttons below." }
  ];

  function addMessage(text, sender, links = []) {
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
      const answer = answers.find(item => item.match.test(question));
      addMessage(answer ? answer.text : "I don’t have a predefined answer for that yet. Try asking about Ranbir’s projects, skills, internship, education, or contact details. You can also email him directly at ranbirpratapsinghbhatia@gmail.com.", 'bot', answer?.links || []);
    }, 650);
  }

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

import finalPointImg from './assets/final-point.jpg'
import uptimeImg from './assets/uptime-pulse.jpg'

export const profile = {
  name: 'Gabriel Duarte Teixeira',
  role: 'Python & Web Automation Developer',
  location: 'Algarve, Portugal',
  email: 'gabrielduteixeira062008@gmail.com',
  github: 'https://github.com/Teixeira1221',
}

export const stats = [
  { value: '20/20', label: 'Final project grade (PAP)' },
  { value: '3+', label: 'Years learning & building' },
  { value: '02', label: 'Company internships' },
  { value: '60+', label: 'Automated tests in my projects' },
]

export const services = [
  {
    title: 'Web scraping & data extraction',
    text: 'Collect product lists, prices, listings or leads from websites into clean Excel, CSV or JSON files, with pagination, retries and robots.txt rules.',
    tags: ['Python', 'BeautifulSoup', 'httpx'],
  },
  {
    title: 'Monitoring & alerts',
    text: 'Get alerts on Telegram, Discord or email when a price drops, a website goes down or a page changes. It runs on a schedule, with no server to maintain.',
    tags: ['GitHub Actions', 'Webhooks', 'Cron'],
  },
  {
    title: 'Workflow automation',
    text: 'Connect the tools a business already uses through APIs and webhooks to remove repetitive manual work, from data entry to reports.',
    tags: ['REST APIs', 'Python', 'n8n / Zapier'],
  },
  {
    title: 'Websites & web apps',
    text: 'Fast, responsive websites and small web apps with a database behind them, from landing pages to admin panels.',
    tags: ['React', 'PHP', 'MySQL'],
  },
]

export const projects = [
  {
    title: 'FINAL POINT',
    kind: 'Game · 20/20 PAP',
    text: 'An original 2D pixel-art action-adventure game built with Godot. The final point (.) sets out to find the truth in a world made of letters and punctuation. It has combat, bosses, dodging, healing and upgrades.',
    tech: ['Godot 4', 'GDScript', 'Pixel art', 'Game design'],
    repo: 'https://github.com/Teixeira1221/Final-Point',
    featured: true,
    image: finalPointImg,
  },
  {
    title: 'leadflow',
    kind: 'Lead capture',
    text: 'Receives contact forms from any website, saves every lead in a database, alerts the team on Telegram, Discord or email within seconds and sends the customer an automatic reply in Portuguese or English. Spam protection and Excel export included.',
    tech: ['Python', 'Flask', 'SQLite', 'SMTP'],
    repo: 'https://github.com/Teixeira1221/leadflow',
    visual: 'pipeline',
    steps: ['Form', 'Saved', 'Team alert', 'Auto-reply'],
  },
  {
    title: 'docflow',
    kind: 'Documents',
    text: 'Turns an Excel sheet into branded PDF quotes and pro-forma invoices with VAT grouped by rate, emails each one to the right client exactly once and builds a monthly summary in Excel.',
    tech: ['Python', 'reportlab', 'openpyxl', 'SMTP'],
    repo: 'https://github.com/Teixeira1221/docflow',
    visual: 'terminal',
    lines: ['$ docflow send documents.xlsx --lang pt', '✓ sent ORC-2026-014   998,76 €', '✓ sent PF-2026-031    553,50 €', '✓ summary.xlsx'],
  },
  {
    title: 'price-watch',
    kind: 'Automation',
    text: 'Tracks product prices on any online shop and sends a Telegram or Discord alert when a price hits your target or drops sharply. It runs daily on GitHub Actions and keeps the price history in SQLite.',
    tech: ['Python', 'SQLite', 'GitHub Actions', 'Telegram API'],
    repo: 'https://github.com/Teixeira1221/price-watch',
    visual: 'terminal',
    lines: ['$ pricewatch check', '✓ Headphones   129.90 EUR ▼', '✓ Mouse         59.99 EUR =', '🔔 Target reached: 129.90 EUR'],
  },
  {
    title: 'uptime-pulse',
    kind: 'Monitoring',
    text: 'Checks websites every 30 minutes for status, response time, required content and SSL expiry. It publishes a live status page and alerts when a site goes down or recovers.',
    tech: ['Python', 'asyncio', 'GitHub Pages', 'CI/CD'],
    repo: 'https://github.com/Teixeira1221/uptime-pulse',
    live: 'https://teixeira1221.github.io/uptime-pulse/',
    image: uptimeImg,
  },
  {
    title: 'scrapekit',
    kind: 'Data extraction',
    text: 'Config-driven scraper: describe a website in a few lines of YAML and get clean Excel, CSV or JSON. It handles pagination, robots.txt, rate limits and retries.',
    tech: ['Python', 'BeautifulSoup', 'openpyxl', 'YAML'],
    repo: 'https://github.com/Teixeira1221/scrapekit',
    visual: 'terminal',
    lines: ['$ scrapekit run books.yaml -o books.xlsx', 'page 1: 20 records', 'page 2: 20 records', '✓ 1000 records saved'],
  },
  {
    title: 'Ad Asset Portal',
    kind: 'Web app · Internship',
    text: 'Portal built during my internship where advertisers submit display-ad campaigns and creatives, and the team reviews and approves them. It has a status workflow, strict creative validation, PDF/ZIP export, an audit log and email notifications.',
    tech: ['PHP', 'Yii2', 'MySQL', 'Bootstrap'],
    repo: 'https://github.com/Teixeira1221/ad-management',
    visual: 'pipeline',
    steps: ['Draft', 'Submitted', 'In review', 'Approved', 'Live'],
  },
]

export const experience = [
  {
    company: 'Anglo Press',
    subtitle: 'The Portugal News',
    type: 'Internship',
    text: 'Web development and technical projects for The Portugal News, an English-language newspaper in Portugal.',
    points: [
      'Built a URL shortening system',
      'QR code generation',
      'Website tab management',
      'Web structures and components',
      'Database development and management',
    ],
    tech: 'Web development · Databases · Automation',
  },
  {
    company: 'Ice Frut',
    subtitle: 'Website & social media',
    type: 'Internship',
    text: "Responsible for the website and social media, working on the company's digital presence and online communication.",
    points: ['Website management', 'Social media management', 'Digital content and online presence'],
    tech: 'Website management · Social media',
  },
]

export const education = [
  {
    when: 'Currently studying',
    school: 'University of Algarve (UAlg)',
    text: 'Degree in Information Systems Management (Gestão de Sistemas de Informação).',
  },
  {
    when: 'Completed',
    school: 'Manuel Teixeira Gomes School',
    text: 'Professional Course in Management and Programming of Computer Systems (Técnico de Gestão e Programação de Sistemas Informáticos).',
    highlight: { value: '20/20', label: 'Final Aptitude Project (PAP): FINAL POINT, an original 2D game' },
  },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'Java', 'PHP', 'SQL', 'GDScript', 'HTML & CSS'] },
  { group: 'Automation & data', items: ['Web scraping', 'REST APIs', 'Webhooks', 'GitHub Actions', 'pytest', 'Excel / CSV'] },
  { group: 'Web', items: ['React', 'Vite', 'Flask', 'Bootstrap', 'Yii2', 'Responsive design'] },
  { group: 'Databases & tools', items: ['MySQL', 'SQLite', 'Git & GitHub', 'Linux', 'Godot'] },
]

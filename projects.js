/*
  Portfolio content.
  Edit text here. The page layout lives in script.js and styles.css.

  Each project has:
  - card:   what shows on the homepage (title, category, cover, filter)
  - study:  the case study (category line, lead, info strip, hero, blocks)
  Block types: text, quote, approach, stats, gallery
  Media: { src, ratio } for images, add type: 'video' and poster for videos,
         fit: true to show the whole image instead of cropping it.
*/

const A = 'assets/';
const R = 'assets/revamp-2026/';
const V = 'assets/video/';

const video = (name, ratio, caption) => ({
  type: 'video',
  src: V + name + '.mp4',
  poster: V + name + '-poster.jpg',
  ratio,
  caption,
});

const PROJECTS = [
  {
    slug: 'data-solutions-for-all',
    filter: 'learning',
    card: { title: 'Data Solutions for All', category: 'Learning Design', cover: R + 'dsa-cover.jpg', coverFit: true, coverBg: '#000' },
    study: {
      category: 'Learning Design  /  Self-paced course',
      title: 'Data Solutions for All',
      lead: "A self-paced series of data courses that brought the UN's data training to colleagues in offices around the world.",
      info: [
        ['Role', 'Instructional Design, Content Design, Visual Assets, Brand Identity, LMS Support'],
        ['Organization', 'United Nations, Department of Operational Support'],
        ['Format', 'Self-paced courses, from full modules to microlearning'],
        ['Tools', 'Figma, Adobe After Effects, Adobe Illustrator, Articulate'],
      ],
      hero: { src: R + 'dsa-cover.jpg', ratio: 1200 / 688 },
      blocks: [
        { type: 'text', label: 'Brief', body: 'The Digital Advancement Training Team at the United Nations was mandated to develop self-paced courses for wider reach to global counterparts.' },
        { type: 'text', label: 'Challenge', body: 'Training offerings across the organization were cluttered, with initiatives competing for the same deadlines and limited resources. A new series had to stand out, accessible, and be easy to take up.' },
        { type: 'approach', items: [
          ['Partner with experts', 'Each course started with SMEs across offices, so content came from the people doing the work.'],
          ['One series, many formats', 'Full modules for depth, microlearning for busy weeks, all under one recognizable brand.'],
          ['Start with a real question', 'Learners define a question from their own role, so data has a purpose from lesson one.'],
          ['Script before you build', 'Storyboards paired every line of script with its visual before production began.'],
          ['Stand out from the clutter', 'With trainings competing for time, the series needed a clear identity and an easy way in.'],
          ['Self-paced by design', 'Colleagues anywhere in the world can learn on their own schedule.'],
        ] },
        { type: 'gallery', title: 'Inside the courses', rows: [
          [video('dsa-lesson-opener', 588 / 279, 'Data Analysis and Visualization - Module Preview'),
           video('dsa-module-preview', 588 / 279, 'Data Analysis and Visualization - Module Preview')],
          [video('dsa-umoja-preview', 588 / 279, 'Umoja Analytics - Module Preview'),
           video('dsa-copilot-preview', 588 / 279, 'Data Analysis with Copilot Chat - Module Preview')],
        ] },
      ],
    },
  },

  {
    slug: 'data-in-play',
    filter: 'learning',
    card: { title: 'Data in Play', category: 'Learning Design', cover: R + 'datainplay-cover.jpg' },
    study: {
      category: 'Learning Design  /  Blended learning',
      title: 'Data in Play',
      lead: 'A blended course that helps senior leaders in UN Peacekeeping Operations find where data fits in their work.',
      info: [
        ['Role', 'Instructional Design, Content Design, Visual Assets, facilitator, LMS Support'],
        ['Organization', 'United Nations, Department of Peacekeeping Operations'],
        ['Format', 'Self-paced course & in-person workshop'],
        ['Tools', 'Figma, Adobe After Effects, Articulate Storyline, Rise 360'],
      ],
      hero: { src: R + 'datainplay-cover.jpg', ratio: 1200 / 668 },
      blocks: [
        { type: 'text', label: 'Problem', body: 'The path to data literacy comes in many phases, and for senior management, using data effectively calls for a different set of needs entirely. In exploring this, we first had to uncover the actual gap to solve.' },
        { type: 'text', label: 'Insight', body: "After conducting learning needs assessments and in-depth interviews with subject matter experts in academic institutions, practitioners in the public sector working on conflict, and data transformation experts, we found that the first step was to support senior leaders in consistently communicating and scoping their teams' data needs." },
        { type: 'text', label: 'Solution', body: "A blended self-paced course followed by an in-person workshop, where senior leaders complete a personalized data needs checklist. In the self-paced part, participants work through use cases and a framework for finding where data-informed approaches fit in peacekeeping. In the workshop, they test their checklist with data experts from the office's support services." },
        { type: 'approach', items: [
          ['Find the real gap', 'Research showed the first gap was motivation, not technical skills.'],
          ['Respect their expertise', 'Senior leaders bring deep credibility, so the course starts from their decisions, not the basics.'],
          ['Make it personal', 'Every participant leaves with their own data needs checklist.'],
        ] },
        { type: 'gallery', title: '', rows: [
          [{ src: R + 'datainplay-preview-1.jpg', ratio: 1200 / 676 }],
          [{ src: R + 'datainplay-inferno.jpg', ratio: 1200 / 676, caption: 'The inferno: navigating data to inform actions' }],
          [video('datainplay-preview', 1200 / 565)],
        ] },
      ],
    },
  },

  {
    slug: 'think-like-a-creative',
    filter: 'playground',
    card: { title: 'Think Like a Creative', category: 'Playground', cover: R + 'tlac-cover.jpg' },
    study: {
      category: 'Playground  /  Workshop',
      title: 'Think Like a Creative',
      lead: 'A seminar on approaching problems the way creatives do, shared with media partners, brand teams and L&D teams.',
      info: [
        ['Role', 'Creator and facilitator'],
        ['Audience', 'Media partners, client brand teams, internal L&D teams'],
        ['Format', 'Seminar and quick guide'],
      ],
      hero: { src: R + 'tlac-cover.jpg', ratio: 1200 / 675 },
      blocks: [
        { type: 'text', label: 'Origin', body: 'This started during my time at Dentsu, as a series of knowledge-sharing sessions with clients and internal teams about how I approached my work as a strategist. I carried this mindset into learning design, where teams I worked with eventually asked me to share it with them too.' },
        { type: 'text', label: 'The seminar', body: 'It combines use cases and guides to help teams see the unique opportunities in approaching learning design through the lens of creative thinking. It has since been shared with partnered media teams, client brand teams and internal L&D teams.' },
        { type: 'text', label: 'The method', body: 'Play, connect, make, change. Stay curious and look for inspiration anywhere, connect with the people you are designing for, turn ideas into actionable thoughts, and change the game with solutions that answer a clear user need.' },
        { type: 'approach', items: [
          ['Stay curious', 'Inspiration comes from anywhere, so the seminar opens with play and questions.'],
          ['Know your audience', 'Connect with the people you design for before designing anything.'],
          ['Change the game', 'Push ideas until they answer a clear user need.'],
        ] },
        { type: 'gallery', title: 'Project previews', rows: [
          [{ src: R + 'tlac-1.jpg', ratio: 588 / 330 }, { src: R + 'tlac-2.jpg', ratio: 588 / 330 }],
          [{ src: R + 'tlac-3.jpg', ratio: 588 / 330 }, { src: R + 'tlac-4.jpg', ratio: 588 / 330 }],
          [{ src: R + 'tlac-5.jpg', ratio: 588 / 330 }, { src: R + 'tlac-6.jpg', ratio: 588 / 330 }],
          [{ src: R + 'tlac-7.jpg', ratio: 1200 / 674 }],
        ] },
      ],
    },
  },

  {
    slug: '24-hour-idea-blitz',
    filter: 'learning',
    card: { title: '24-hour Idea Blitz', category: 'Learning Design', cover: A + '24-hour idea blitz/cover_24hour_project.jpeg' },
    study: {
      category: 'Learning Design  /  Self-paced course',
      title: '24-hour Idea Blitz',
      lead: 'An e-learning course that helps students get past the blank page and start their assignments within 24 hours.',
      info: [
        ['Audience', 'Higher education students'],
        ['Format', 'Self-paced e-learning course'],
        ['Tools', 'Figma, Rise 360'],
        ['Context', 'NYU, Learning Technology & Experience Design'],
      ],
      hero: { src: A + '24-hour idea blitz/cover_24hour_project.jpeg', ratio: 1200 / 632 },
      blocks: [
        { type: 'text', label: 'Problem', body: 'Higher education students often juggle multiple assignments at once, leaving them overwhelmed and struggling to meet deadlines.' },
        { type: 'text', label: 'Insight', body: 'While tight deadlines are stressful, students often find that the hardest part is just getting started, especially when faced with a blank page.' },
        { type: 'text', label: 'Solution', body: 'A 24-hour hack to help students break through mental blocks, using five simple strategies to jumpstart their assignments with confidence.' },
        { type: 'approach', items: [
          ['Start small', 'The hardest part is starting, so every strategy is a quick first step.'],
          ['Five strategies, one day', 'Short, practical techniques students can use right away.'],
          ['Design for stress', 'Built for students juggling deadlines, not for ideal conditions.'],
        ] },
        { type: 'gallery', title: 'Project previews', rows: [
          [video('idea-blitz-walkthrough', 16 / 9, 'Course walkthrough')],
        ] },
      ],
    },
  },

  {
    slug: 'learning-in-the-wild',
    filter: 'research',
    card: { title: 'Learning in the Wild', category: 'Learning Design, Research', cover: A + 'learning in the wild/coverbookmock.jpg' },
    study: {
      category: 'Learning Design  /  Observational research',
      title: 'Learning in the Wild',
      lead: 'An observational study of how people learn on a cooking show, presented as a cookbook.',
      info: [
        ['Method', '8 to 10 hours of observation'],
        ['Output', 'Illustrated cookbook'],
        ['Context', 'NYU, Learning Technology & Experience Design'],
      ],
      hero: { src: A + 'learning in the wild/coverbookmock.jpg', ratio: 1200 / 720 },
      blocks: [
        { type: 'text', label: 'Brief', body: 'Learning happens everywhere, even in our favorite TV shows. We were tasked with conducting 8 to 10 hours of observation on The Big Family Cooking Showdown, to explore how participants engage in different forms of learning throughout the show.' },
        { type: 'text', label: 'What we looked for', body: 'How learning theories such as Constructivism, Constructionism, Socio-Constructivism and Situativity show up naturally as families cook, compete and learn from each other.' },
        { type: 'text', label: 'Solution', body: 'Given the nature of the show, a cookbook became the perfect medium for our findings. As readers flip through its pages, they discover how each learning theory unfolds in the kitchen.' },
        { type: 'approach', items: [
          ['Watch before concluding', 'Hours of observation came before any conclusions.'],
          ['Theory you can see', 'Each learning theory is tied to a real moment from the show.'],
          ['Fit the medium to the story', 'Findings from a cooking show belong in a cookbook.'],
        ] },
        { type: 'gallery', title: 'Project previews', rows: [
          [{ src: A + 'learning in the wild/book_contents_mockup.jpg', ratio: 1200 / 900, caption: 'Inside the cookbook' }],
        ] },
      ],
    },
  },

  {
    slug: 'workinclass',
    filter: 'learning',
    card: { title: 'workinclass', category: 'Learning Design, UX', cover: R + 'wic-wordmark.jpg', coverFit: true, coverBg: '#000' },
    study: {
      category: 'Learning Design  /  UX  /  NYU',
      title: 'workinclass',
      lead: 'A platform that brings micro-internships into university courses, so students build the applied skills employers look for.',
      info: [
        ['Role', 'Research, Design, Prototype, Website Design & Development'],
        ['Context', 'NYU Educational Communication and Technology'],
        ['Format', 'Web platform and mobile concept'],
        ['Tools', 'Figma, HTML, CSS, JavaScript'],
      ],
      hero: { src: R + 'wic-wordmark.jpg', ratio: 1200 / 560, fit: true, bg: '#0a0a0a' },
      blocks: [
        { type: 'quote', label: 'How might we', body: 'Facilitate student access to developing applied skills for employment needs?' },
        { type: 'text', label: 'The idea', body: 'Get tech and design program instructors at NYU to enrich their coursework, by facilitating micro-internship opportunities posted by practitioners in the field. This gives students access to the technical and soft skills essential for employment.' },
        { type: 'text', label: 'How it works', body: 'Class projects give students training on specific skills. Micro-internships connect them to opportunities within and outside the course. Together, they build a student work portfolio with real industry exposure.' },
        { type: 'approach', items: [
          ['Start in the classroom', 'Work experience fits into courses students already take.'],
          ['Real briefs, real people', 'Micro-internships are posted by practitioners in the field.'],
          ['Skills employers want', 'Trending skills in the industry guide what students practice.'],
        ] },
        { type: 'gallery', title: 'Project previews', rows: [
          [{ src: A + 'workinclass/wicslide3.jpg', ratio: 588 / 330, caption: 'Problem' },
           { src: A + 'workinclass/wicslide4.jpg', ratio: 588 / 330, caption: 'Research' }],
          [{ src: R + 'wic-poster.jpg', ratio: 588 / 882, caption: 'How it works' },
           { ...video('workinclass-demo', 1344 / 1258, 'Website'), fit: true, bg: '#000' }],
        ] },
      ],
    },
  },

  {
    slug: 'ilrn-2024',
    filter: 'research',
    card: { title: 'iLRN 2024', category: 'Learning Design, Research', cover: A + 'iLRN2024/iLRN_thumbnail.png' },
    study: {
      category: 'Research  /  Published paper, iLRN 2024',
      title: 'Promoting Science Identity Exploration',
      lead: "An analysis of how WaterWays' game design features help 3rd to 5th graders see themselves as scientists, published at iLRN 2024.",
      info: [
        ['Role', 'Co-author'],
        ['Partners', 'Killer Snails, New York University'],
        ['Published', 'iLRN 2024, Springer CCIS vol. 2271'],
        ['Read it', { text: 'View paper ↗', href: 'https://link.springer.com/chapter/10.1007/978-3-031-80475-5_28' }],
      ],
      hero: { src: A + 'iLRN2024/iLRN_thumbnail.png', ratio: 1200 / 569, fit: true, bg: '#f7f5f0' },
      blocks: [
        { type: 'text', label: 'Background', body: 'This study comes from my interest in understanding what motivates people. In advertising, I managed accounts targeting diverse audiences, diving deep into their behavior and designing brand communications around their journeys. This research continues that work: designing for people, whether to communicate or to educate.' },
        { type: 'text', label: 'The question', body: 'How do the design features of WaterWays, a game-based science curriculum supplement created by Killer Snails, support science identity development among third to fifth graders?' },
        { type: 'text', label: 'Method', body: 'We used the Projective Reflection framework to analyze WaterWays, drawing on qualitative interviews with teachers who piloted it in their classrooms.' },
        { type: 'text', label: 'Findings', body: 'Features like AR and WebVR, interactive mini-games, automated read-aloud and a chat function each support different parts of science identity, from knowledge and interest to self-organization and self-perception.' },
        { type: 'gallery', title: 'Project previews', rows: [
          [{ src: R + 'ilrn-paper-1.jpg', ratio: 588 / 891 }, { src: R + 'ilrn-paper-2.jpg', ratio: 588 / 891 }],
        ] },
      ],
    },
  },

  {
    slug: 'the-vendor-hero',
    filter: 'strategy',
    card: { title: 'Cannes Young Lions', category: 'Strategic Planning', cover: A + 'cannes young lions/Cover_CannesYoungLions.png' },
    study: {
      category: 'Strategic Planning  /  Cannes Young Lions Indonesia, winner',
      title: 'The Vendor Hero',
      lead: "A 24-hour digital challenge entry that made mask-wearing worth the hustle for Indonesia's street food vendors.",
      info: [
        ['Role', 'Strategist, Content Design, Implement Visuals'],
        ['Agency', 'Dentsu Creative'],
        ['Format', '24-hour digital design challenge'],
        ['Recognition', 'Young Lions Indonesia, winner'],
      ],
      hero: { src: A + 'cannes young lions/Cover_CannesYoungLions.png', ratio: 1200 / 675 },
      blocks: [
        { type: 'text', label: 'Background', body: 'During the pandemic, there was a lot of resistance to wear masks in Indonesia, especially from the low-income population. Research found that 71% of this group was street food vendors. So what if we incentivize mask-wearing in a way that ties into their day-to-day hustle?' },
        { type: 'gallery', title: 'Project previews', rows: [
          [{ src: A + 'cannes young lions/Brief_Cannes.png', ratio: 1200 / 676 }],
          [{ src: A + 'cannes young lions/Howitworks_Cannes.png', ratio: 1200 / 1533, caption: 'How it works' }],
          [{ src: R + 'cannes-magazine.jpg', ratio: 1200 / 902, caption: 'Featured in print' }],
        ] },
      ],
    },
  },

  {
    slug: 'honda-city',
    filter: 'strategy',
    card: { title: 'Honda City', category: 'Strategic Planning', cover: A + 'hondacity/COVER.jpg' },
    study: {
      category: 'Strategic Planning  /  Brand positioning',
      title: 'Honda City: Own Your City',
      lead: 'Repositioning the Honda City as a true city sedan for a maturing audience in Indonesia.',
      info: [
        ['Role', 'Strategist, Brand proposition'],
        ['Agency', 'Dentsu Creative'],
        ['Client', 'Honda Indonesia'],
        ['Format', 'Brand strategy and proposition'],
      ],
      hero: { src: A + 'hondacity/COVER.jpg', ratio: 1200 / 675 },
      blocks: [
        { type: 'text', label: 'Challenge', body: "The sedan market was declining as MPVs, SUVs and city cars became the preferred choice. Sedans didn't lose popularity, but they lacked relatability to what their audience needed as their lives matured." },
        { type: 'text', label: 'Audience', body: 'The Rising Stars: 30 to 39, married, in a stable career and a new chapter of life. They prioritize the comfort of their growing family, but still value a quality driving experience. The city is their canvas, and they spend a lot of their time trying to own it.' },
        { type: 'quote', label: 'Insight', body: '"They think they have to choose other cars because they have to sacrifice what they used to love. But sedan still lives rent free in their heart."' },
        { type: 'text', label: 'Proposition', body: 'Own Your City. The all new Honda City as a true city sedan, built for the demands of city life with remarkable design, performance and features. A versatile companion for the rising stars as they enter a new chapter.' },
        { type: 'approach', items: [
          ['Read the data', 'Search trends showed sedan interest still peaking, even as sales dropped.'],
          ["Find who it's for", 'The audience had matured, so the positioning had to mature with them.'],
          ["Reframe, don't reinvent", 'Same car, new role: a true city sedan.'],
        ] },
        { type: 'gallery', title: 'Project previews', rows: [
          [{ src: A + 'hondacity/slide 2 (1).jpg', ratio: 588 / 330 }, { src: A + 'hondacity/slide 3 (2).jpg', ratio: 588 / 330 }],
          [{ src: A + 'hondacity/slide 4 (1).jpg', ratio: 588 / 330 }, { src: A + 'hondacity/slide 5 (1).jpg', ratio: 588 / 330 }],
          [{ src: A + 'hondacity/slide 6 (2).jpg', ratio: 1200 / 674 }],
          [video('honda-site-mockup', 16 / 9, 'Website')],
        ] },
      ],
    },
  },

  {
    slug: 'vuse',
    filter: 'strategy',
    card: { title: 'Vuse', category: 'Strategic Planning', cover: A + 'vuse/vusecover.jpg' },
    study: {
      category: 'Strategic Planning  /  Brand strategy',
      title: 'Vuse: Express Your Game',
      lead: "Building Vuse into a cultural symbol for Indonesia's creative class.",
      info: [
        ['Role', 'Strategist, Brand manifesto'],
        ['Agency', 'Dentsu Creative'],
        ['Client', 'Vuse Indonesia'],
        ['Format', 'Brand proposition and communication plan'],
      ],
      hero: { src: A + 'vuse/vusecover.jpg', ratio: 1200 / 687 },
      blocks: [
        { type: 'text', label: 'Challenge', body: 'Move Vuse from just a high quality vape with intuitive design, to a social symbol that lets the target audience express their multifaceted identities.' },
        { type: 'text', label: 'Insight', body: "Kantar's survey showed smell and taste as the top two reasons Indonesians choose a vape. Our in-depth interviews found a third: imagery. People want a socially acceptable vape that reflects their lifestyle." },
        { type: 'stats', title: 'What drives the choice', items: [
          ['44%', 'choose vape for its smell'],
          ['35%', 'choose vape for its taste'],
        ] },
        { type: 'text', label: 'Audience', body: "The creative class: people who might be a workaholic one day and a free spirit with multiple jobs the next. They might be nothing at all, or everything at once, and they're in charge of whichever games they decide to play." },
        { type: 'quote', label: 'Big idea', body: 'Express Your Game. For the creative class who refuses to be boxed into a single definition.' },
        { type: 'text', label: 'Execution', body: 'Vuse as a cultural symbol that plays by its own rules: bold comms, unconventional marketing tactics and traditional media that creates buzz, across direct marketing, social media and brand experiences.' },
        { type: 'approach', items: [
          ['Look past the survey', 'Interviews found the reason the numbers missed: imagery.'],
          ['Speak to identity', 'The creative class wants a brand that reflects who they are.'],
          ['Create buzz', 'Unconventional tactics to drive word of mouth.'],
        ] },
        { type: 'gallery', title: 'Project previews', rows: [
          [{ src: A + 'vuse/slide3.jpg', ratio: 16 / 9 }, { src: A + 'vuse/slide4.jpg', ratio: 16 / 9 }],
          [{ src: A + 'vuse/slide5.jpg', ratio: 16 / 9 }, { src: A + 'vuse/slide6.jpg', ratio: 16 / 9 }],
          [{ src: A + 'vuse/slide7.jpg', ratio: 16 / 9 }, { src: A + 'vuse/slide8.jpg', ratio: 16 / 9 }],
        ] },
      ],
    },
  },

  {
    slug: 'the-social-pop-up',
    filter: 'playground',
    card: { title: 'Social Pop-up', category: 'Playground, UX', cover: R + 'social-cover.jpg' },
    study: {
      category: 'Playground  /  UX design',
      title: 'The Social Pop-up',
      lead: 'An app concept that helps international students in NYC build a social life that fits their routine.',
      info: [
        ['Role', 'UI/UX design'],
        ['Format', 'Mobile app concept'],
        ['Tools', 'Figma'],
      ],
      hero: { src: A + 'social pop-up/mock_up_2.png', ratio: 1200 / 780 },
      blocks: [
        { type: 'text', label: 'Problem', body: 'Moving to NYC is exciting, but for international students, building a sense of community can feel overwhelming and isolating.' },
        { type: 'text', label: 'Insight', body: 'Students are eager to grow their social network, but with demanding schoolwork, they prefer opportunities close to home or along their usual transit routes.' },
        { type: 'text', label: 'Solution', body: 'The Social Pop-up is a platform that helps students socialize effortlessly. It curates nearby events based on their interests and integrates with their calendars to fit their routines.' },
        { type: 'approach', items: [
          ['Close to home', 'Events are curated by where students already are.'],
          ['Fit their routine', 'Calendar integration means socializing never competes with school.'],
          ['Start from interests', 'Recommendations begin with what students care about.'],
        ] },
        { type: 'gallery', title: 'Project previews', rows: [
          [{ src: R + 'social-ideas.jpg', ratio: 1200 / 846, caption: 'Ideas' }],
          [{ src: R + 'social-prototype.jpg', ratio: 1200 / 625, caption: 'From sketches to prototype' }],
          [{ src: R + 'social-cover.jpg', ratio: 1200 / 800 }],
        ] },
      ],
    },
  },

  {
    slug: 'bottle-for-botol',
    filter: 'playground',
    card: { title: 'Bottle for Botol', category: 'Playground, Visual Design', cover: R + 'bfb-cover.jpg' },
    study: {
      category: 'Playground  /  Visual design',
      title: 'Bottle for Botol',
      lead: 'Applying a mission-driven brand identity across promotional and product materials, presented in a brand book.',
      info: [
        ['Role', 'Visual identity application'],
        ['Client', 'Bottle for Botol'],
        ['Format', 'Brand book'],
        ['Tools', 'Adobe Photoshop, Adobe Illustrator'],
        ['Agency', 'DrawHistory'],
      ],
      hero: { src: R + 'bfb-cover.jpg', ratio: 1200 / 700 },
      blocks: [
        { type: 'text', label: 'Overview', body: "With every bottle purchased, Bottle for Botol delivers ocean-saving education to classrooms around the world. That's the heart of the brand's mission. This project applied the brand's visual identity across its promotional and product materials, presented in a comprehensive brand book." },
        { type: 'gallery', title: 'Project previews', note: 'Created for DrawHistory, a design agency based in Perth, Australia.', rows: [
          [{ src: R + 'bfb-brandbook.jpg', ratio: 1200 / 847 }],
        ] },
      ],
    },
  },

  {
    slug: 'portraits',
    filter: 'playground',
    card: { title: 'Portraits', category: 'Playground', cover: R + 'portraits-1.jpg' },
    study: {
      category: 'Playground  /  Commissioned work, for fun',
      title: 'Portraits',
      lead: 'Commissioned portraits and illustrations, made for fun.',
      info: [
        ['Type', 'Portraits, Illustrations'],
        ['Tools', 'Adobe Illustrator'],
      ],
      hero: { src: R + 'portraits-hero.jpg', ratio: 1200 / 798, fit: true, bg: '#f2f2ed' },
      blocks: [
        { type: 'gallery', title: 'Selected pieces', rows: [
          [{ src: R + 'portraits-1.jpg', ratio: 588 / 414 }, { src: R + 'portraits-2.jpg', ratio: 588 / 414, fit: true, bg: '#f7f5f0' }],
        ] },
      ],
    },
  },
];

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'learning', label: 'Learning Design' },
  { id: 'strategy', label: 'Strategic Planning' },
  { id: 'research', label: 'Research' },
  { id: 'playground', label: 'Playground' },
];

const ROLES = ['Learning Designer', 'Strategic Planner', 'Problem-Solver', 'Digital Doodler', 'Pattern Searcher', 'Growth Seeker'];

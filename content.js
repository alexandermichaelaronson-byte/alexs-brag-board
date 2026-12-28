/*
  content.js holds every word on the page. Edit this file, push, and the site rebuilds itself.
  Colors and fonts live in theme.css. The layout lives in index.html.
*/
window.BOARD = {
  name: "Alex Aronson",

  // BOOKING: paste your Google Calendar or Calendly link between the quotes.
  // While it is empty, the button opens an email to you instead.
  bookingUrl: "",
  email: "alex.aronson@emory.edu",
  linkedin: "https://www.linkedin.com/in/aronsonalexander",
  github: "https://github.com/alexaronson-byte",

  marquee: "Alex Aronson",
  intro: "Emory Goizueta business student, nutrition science minor",

  // The big screen. Clicking it opens the full story.
  feature: {
    id: "home-field",
    title: "Home Field Advantage",
    lead: "First place out of 34 teams at the PwC x Goizueta case competition. We told Under Armour which company to buy, and what not to pay for it.",
    img: "assets/case-1.webp", alt: "Title slide: Home Field Advantage, acquiring D1 Training to win the next generation of athletes"
  },

  // Posters in the lobby. art is the name of a drawing in index.html.
  posters: [
    { id: "eleven-ports", art: "ports", title: "Eleven Ports", tagline: "One waterfront. Eleven neighbors. Who’s the competition?", where: "V&A Waterfront, Cape Town" },
    { id: "front-desk", art: "cup", title: "From Barista to Front Desk", tagline: "Three modules, three weeks, one real interview.", where: "For Refuge Coffee, Atlanta" },
    { id: "quest-log", art: "quest", title: "Quest Log", tagline: "Your to-do list, but it goes somewhere.", where: "ProMazo" },
    { id: "paper-trail", art: "fax", title: "Paper Trail", tagline: "The fax machine had a good run.", where: "Charles Schwab" },
    { id: "callback", art: "phone", title: "The Callback", tagline: "She said to follow up in two weeks. That was a month ago.", where: "My recruiting tracker" },
    { id: "loyalty-lab", art: "lab", title: "The Loyalty Lab", tagline: "One client. 115,000 possible teammates.", where: "Class project for Digitas" },
    { id: "second-floor", art: "court", title: "The Second Floor", tagline: "Nine courts downstairs. Nothing up here. Yet.", where: "Advantage Indoor, Houston" },
    { id: "common-ground", art: "field", title: "Common Ground", tagline: "Good neighbors, five industries wide.", where: "For the Agrifields Foundation" }
  ],

  // Screens from the route plotter video, in sailing order.
  sail: ["assets/yacht-1.webp", "assets/yacht-2.webp", "assets/yacht-3.webp", "assets/yacht-4.webp", "assets/yacht-5.webp", "assets/yacht-6.webp"],

  // The full stories. Every poster, credit and skill opens one of these.
  stories: {
    "home-field": {
      title: "Home Field Advantage", meta: "PwC x Goizueta case competition, fall 2026. Team of four.",
      blocks: [
        ["The problem", "Under Armour’s North American sales fell 7.9% in a year and footwear fell 10.8%. In one survey, only 1% of upper-income teens named it their favorite shoe. The case asked which smaller company it should buy."],
        ["What we did", ["Limited our search to health, fitness and youth sports.", "Screened five kinds of targets against six tests. Only D1 Training passed all six.", "Capped the price at $80M and set a walk-away point at $100M.", "Planned a 10-gym pilot with a go or no-go gate before any national rollout."]],
        ["How it ended", "First place out of 34 teams and more than 140 participants. PwC managers from the New York office judged the finals."]
      ],
      note: "The financial figures are our team’s estimates for a student competition.",
      images: [
        { src: "assets/case-9.webp", alt: "Slide: three plays turn D1’s training floor into Under Armour’s growth engine", cap: "The idea: three plays, each fixing one of Under Armour’s gaps." },
        { src: "assets/case-15.webp", alt: "Slide: estimated 11.4 percent return on 85 million dollars by 2031", cap: "The money: what we thought it would earn, and what could break it." }
      ],
      links: [{ label: "Read the winning deck (PDF, 14 slides)", url: "assets/home-field-advantage.pdf" }]
    },
    "eleven-ports": {
      title: "Eleven Ports", meta: "V&A Waterfront, African Superyacht Working Group. Cape Town, May to July 2026.",
      opener: "yacht",
      blocks: [
        ["The problem", "Superyachts are rerouting around Africa, and Cape Town’s V&A Waterfront wants to be where they stop. It also works with a group of 11 countries to build up the whole region. Which of their ports could end up competing with it, and how do you get captains to come at all?"],
        ["What I did", ["Project managed a six-person team advising marine executives.", "Evaluated 11 ports on 22 criteria, drawing on more than 20 interviews.", "Co-developed the route plotter above. A captain enters the yacht, dates and interests, and it plans the stops.", "Co-developed the risk score below, then worked through what happens to Cape Town if each port grows.", "Presented the global market, South Africa’s position and the five riskiest ports."]],
        ["What we found", "Growing the region mostly helps Cape Town. One port came out high risk, three medium and seven low. Tap a dot to see which is which."]
      ],
      widget: "matrix",
      images: [
        { src: "assets/va-diversions.webp", alt: "World map of yacht hubs, ports affected by geopolitics, and new routes passing Cape Town", cap: "Why now: trouble at Suez, Hormuz and Panama is sending yachts past Cape Town." },
        { src: "assets/va-market.webp", alt: "Slide: more than 6,200 superyachts in operation, 1,093 being built or planned, and the four regions that dominate", cap: "The market: four regions dominate, and none of them is in southern Africa." },
        { src: "assets/va-readiness.webp", alt: "Slide: South Africa scores 2.7 for yachting readiness, the highest of 11 countries", cap: "Where Cape Town stands: South Africa scored highest of the 11, but only just." },
        { src: "assets/va-scenarios.webp", alt: "Table: upside and downside for Cape Town from Durban, Seychelles, Mauritius, Namibia and St. Helena, today and if the region develops", cap: "What if: the upside and downside for Cape Town (CPT), today and if the region develops." },
        { src: "assets/yacht-port.webp", alt: "Route plotter page for Réunion: passage time, best months, three possible ports and the services each yacht can get", cap: "Back in the route plotter: every stop gets its own page. This one is Réunion." }
      ]
    },
    "front-desk": {
      title: "From Barista to Front Desk", meta: "180 Degrees Consulting, Emory chapter, for Refuge Coffee. Fall 2026.",
      blocks: [
        ["The problem", "Refuge Coffee is an Atlanta nonprofit that trains 15 to 20 refugees and immigrants a year as baristas. After its founder retired, it wanted to open a path into jobs beyond coffee, with very little staff time to spare."],
        ["What I did", ["Co-led a four-person student team through three workstreams and the final recommendation.", "Designed a three-week hotel pilot for three to five trainees, ending in a real interview.", "Put together the three-module English curriculum behind it, plus the readiness checks a trainee passes first.", "Made it a printed brochure, so leadership had something to hold and mark up."]],
        ["Where it stands", "We delivered it to Refuge’s leadership in December 2026 as a proposed pilot."]
      ],
      images: [{ src: "assets/refuge-pathway.webp", alt: "Slide: Hotel Industry Pathway Program, from check-offs through week three at a partner hotel", cap: "The pilot on one slide, from our final presentation." }, { src: "assets/brochure-inside.webp", alt: "Inside of the brochure: three modules covering guest-service English, workplace professionalism and industry vocabulary", cap: "From the brochure: three modules, planned as four 90-minute sessions each." }]
    },
    "quest-log": {
      title: "Quest Log", meta: "A feature for ProMazo’s task tracker. Winter 2026.",
      blocks: [
        ["The problem", "A task board tells you what’s due. It doesn’t tell you what any of it is adding up to."],
        ["What I did", ["Started with a concept and a clickable rendering, before any code.", "Turned goals into a road with stops. Zoom out for the long-term vision, zoom in for this week.", "Took it to a working first version inside the real app. I’m now reworking it after my manager’s review."]],
        ["Where it stands", "In review. The biggest note I got was to swap three trails for one road, and it’s better for it."]
      ],
      widget: "quest"
    },
    "paper-trail": {
      title: "Paper Trail", meta: "Charles Schwab, internal strategy intern. Atlanta, October 2026 to now.",
      blocks: [
        ["The problem", "Opening or transferring an account can still mean paper and fax. A paper form can’t warn anyone about a field they missed."],
        ["What I do", ["Help move paper and fax-based forms for account openings and transfers to digital ones.", "Check each digital form against its PDF original, so required, compliance and error-checked fields all behave."]],
        ["What it’s for", "Fewer incomplete or incorrect submissions from clients."]
      ],
      widget: "form",
      note: "The real forms are internal, so I made this one up to show the idea."
    },
    "callback": {
      title: "The Callback", meta: "Recruiting tracker. December 2026.",
      blocks: [
        ["The problem", "Consulting recruiting means remembering dozens of people, deadlines and stories at once. I had mine in a spreadsheet, and a spreadsheet won’t tell you who you’re forgetting."],
        ["What I did", ["Turned my own tracker into a website other students can use.", "Gave every contact a timeline, so you can see who’s going quiet.", "Added programs with deadlines, 47 interview questions and a place to keep your stories.", "Kept it private: what you type is saved in your own browser."]],
        ["Where it stands", "A working prototype. I’m planning to share it with members of my consulting club."]
      ],
      images: [
        { src: "assets/tracker-person.webp", alt: "A made-up contact’s page with a six-month timeline, conversations and personal details", cap: "One person’s page. Maya is made up." },
        { src: "assets/tracker-programs.webp", alt: "A list of programs with deadlines and status buttons", cap: "Programs, sorted by what’s due next." },
        { src: "assets/tracker-practice.webp", alt: "A list of interview questions grouped by theme", cap: "Questions to practice, tied to your own stories." }
      ],
      links: [{ label: "Try the prototype", url: "demos/recruiting-tracker.html" }]
    },
    "loyalty-lab": {
      title: "The Loyalty Lab", meta: "Business communications final project for Digitas. Fall 2026. Team of six.",
      blocks: [
        ["The problem", "Digitas is a full-service agency, and full-service agencies lose pitches to specialists. It also sits in a family of sister agencies that aren’t always sure who owns the client."],
        ["What we proposed", ["A specialist group inside Digitas that builds one matched team per client.", "A shared dashboard, so everyone sees the same brief, goals and status.", "A team charter that settles who leads before the work starts.", "A 12-month pilot for $250,000, with a checkpoint at month six."]],
        ["Where the idea came from", "BCG had a similar problem and built BCG X. We used it as our case study."]
      ],
      images: [
        { src: "assets/lab-idea.webp", alt: "Slide: the Loyalty Lab gives every client a specialist team", cap: "The Lab sits inside Digitas, which sits inside Publicis." },
        { src: "assets/lab-dashboard.webp", alt: "Slide: a mock dashboard with one card per client", cap: "The dashboard. Clients are examples." },
        { src: "assets/lab-pitch.webp", alt: "Slide: assemble, align, pitch", cap: "From brief to pitch in three steps." }
      ]
    },
    "second-floor": {
      title: "The Second Floor", meta: "Freelance work for Advantage Indoor, Houston. Summer 2026.",
      blocks: [
        ["The problem", "I used to coach at this club. Its owner needed one clear presentation of the business, and ideas for an upstairs nobody was using."],
        ["What I did", ["Built the full 16-slide presentation.", "Reconciled the numbers behind it.", "Laid out two ways to use the second floor: a gym that looks over the courts, or a café and workspace with a small gym."]],
        ["The part I like", "Moving the gym upstairs frees enough room below for a tenth court."]
      ],
      images: [
        { src: "assets/adin-concepts.webp", alt: "Slide: two concept renderings, a second-floor gym and a co-working café", cap: "Two concepts for the same empty floor." },
        { src: "assets/adin-buildout.webp", alt: "Slide detail: relocate the gym to level two and convert level one to court ten", cap: "How the space would move around." }
      ],
      note: "I’m only showing the renovation ideas. The rest of the deck belongs to the owner."
    },
    "common-ground": {
      title: "Common Ground", meta: "180 Degrees Consulting, Emory chapter, for the Agrifields Foundation. Spring 2026.",
      blocks: [
        ["The problem", "Agrifields supports farmers in rural India. It wanted more partners, and a plan for a learning center farmers would come back to."],
        ["What we did", ["I was one of four consultants on a five-person team.", "Screened companies for fit in five sectors, from farming to fitness.", "Found three health nonprofits already working in the region.", "Planned the learning center: speakers, hands-on activities and six ways to tell if it’s working."]]
      ],
      images: [
        { src: "assets/agri-screen.webp", alt: "Slide: four steps for screening corporate partners", cap: "How we decided which companies were worth a call." },
        { src: "assets/agri-metrics.webp", alt: "Slide: six program impact metrics", cap: "Six ways to tell if the learning center is working." }
      ]
    },
    "center-court": {
      title: "Assistant tennis coach", meta: "Advantage Indoor Tennis, Houston. May to August 2023.",
      blocks: [["What I did", ["Ran a 12-week training program for more than 20 players ages 5 to 15.", "Planned lessons by developmental stage and skill level.", "Helped five or more players move up into elite groups."]]]
    },
    "dessert": {
      title: "Cashier and server", meta: "Dessert Gallery Bakery & Café, Houston. May to December 2024.",
      blocks: [["What I did", ["Coordinated 350+ orders a day, and 600+ on weekends, with 10 kitchen staff.", "Was the person customers talked to when an order or payment went wrong.", "Kept inventory accurate across 100+ daily items."]]]
    },
    "methodist": {
      title: "Volunteer", meta: "Houston Methodist Hospital, The Woodlands. May to August 2024.",
      blocks: [["What I did", ["Presented a social media strategy to the CEO and upper management.", "Delivered meals to 60+ patients a shift."]]]
    },
    "spark": {
      title: "Mentor", meta: "Spark Mentorship Group, Atlanta. January to August 2026.",
      blocks: [["What I did", ["Mentored three or more neurodivergent adults in weekly sessions.", "Used goal tracking so mentees could see their own progress week to week."]]]
    }
  },

  credits: [
    { role: "Internal strategy intern", org: "Charles Schwab", when: "2026 to now", story: "paper-trail" },
    { role: "Team lead", org: "180 Degrees Consulting", when: "2026 to now", story: "front-desk" },
    { role: "Project management intern", org: "V&A Waterfront", when: "2026", story: "eleven-ports" },
    { role: "Freelance presentation designer", org: "Advantage Indoor", when: "2026", story: "second-floor" },
    { role: "Mentor", org: "Spark Mentorship Group", when: "2026", story: "spark" },
    { role: "Cashier and server", org: "Dessert Gallery", when: "2024", story: "dessert" },
    { role: "Volunteer", org: "Houston Methodist Hospital", when: "2024", story: "methodist" },
    { role: "Assistant tennis coach", org: "Advantage Indoor Tennis", when: "2023", story: "center-court" }
  ],
  education: "BBA, Emory University, Goizueta Business School, class of 2029. Strategic management and marketing, with a minor in nutrition science.",
  awards: ["Winner, PwC x Goizueta case competition", "Winner, NYU x Emory 180 Degrees Consulting case competition"],

  skills: [
    ["Leading a team", "eleven-ports"], ["Scoring risk", "eleven-ports"], ["Making the case for a deal", "home-field"],
    ["Designing a program", "front-desk"], ["Designing a product", "quest-log"], ["Building a tool", "callback"], ["Catching errors", "paper-trail"], ["Keeping calm in a rush", "dessert"]
  ],

  // Icons are drawn in index.html: mask, bowl, barbell, yarn, dog, racket.
  snacks: [
    { icon: "mask", name: "Sleep science" }, { icon: "bowl", name: "Holistic nutrition" }, { icon: "barbell", name: "Weightlifting" },
    { icon: "yarn", name: "Crochet" }, { icon: "dog", name: "German shepherds" }, { icon: "racket", name: "Tennis" }
  ],

  // Conversation starters. The line underneath shows up like a movie subtitle.
  talk: { title: "Talk to me during the previews", lead: "Good ways to start a conversation. Pick one, or let the reel decide.", items: [
    ["Severance", "Would you take the job?"],
    ["Jurassic Park", "Whose fault was it, really?"],
    ["The Hunger Games", "Books or movies? There’s a right answer."],
    ["Limited series", "Tell me one I haven’t seen."],
    ["A good mystery", "Do you try to solve it, or just enjoy it?"],
    ["Cape Town", "I spent a summer there. Ask me about it."],
    ["Learning Portuguese", "Fala devagar, por favor."],
    ["App ideas", "I have a list. I bet you do too."],
    ["Food labels", "What’s the strangest ingredient you’ve found?"],
    ["Houston", "Defend your city. I’ll defend mine."]
  ] },

  tickets: [
    { label: "Work together", subject: "Working together" },
    { label: "Ask about a project", subject: "A question about one of your projects" },
    { label: "Just say hi", subject: "Hello" }
  ]
};

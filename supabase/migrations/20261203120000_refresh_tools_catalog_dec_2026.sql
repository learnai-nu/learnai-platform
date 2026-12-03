-- Editorial refresh of the tools catalogue, December 2026.
-- Updates prices, model references and product status for both locales,
-- unpublishes Sora (discontinued by OpenAI in 2026) and adds the missing
-- English Grok Bot row.

begin;

-- Adobe Firefly
update public.tools set
  pricing_display = 'Gratis (begrænset) eller fra $9,99/md (Firefly Standard)',
  tagline = 'Kommercielt sikker AI-billed- og videogenerering fra Adobe',
  description = 'Firefly er skabt til erhvervsbrug med fokus på ophavsretlig sikkerhed. Den findes som selvstændig app og er integreret i Photoshop og resten af Creative Cloud, så du kan redigere billeder lynhurtigt med Generative Fill og lave korte videoklip.',
  key_features = array['Generative Fill: Tilføj eller fjern objekter med tekst', 'Firefly Video: Generér korte videoklip fra tekst eller billeder', 'Commercial Safety: Trænet på licenseret Adobe-data']
where slug = 'adobe-firefly' and locale = 'da';
update public.tools set
  pricing_display = 'Free (limited) or from $9.99/mo (Firefly Standard)',
  tagline = 'Commercially safe AI image and video generation from Adobe',
  description = 'Firefly is built for business use with a focus on copyright safety. It is available as a standalone app and built into Photoshop and the rest of Creative Cloud, so you can edit images quickly with Generative Fill and create short video clips.',
  key_features = array['Generative Fill: Add or remove objects with text', 'Firefly Video: Generate short clips from text or images', 'Commercial Safety: Trained on licensed Adobe data']
where slug = 'adobe-firefly' and locale = 'en';

-- Bolt.new
update public.tools set pricing_display = 'Gratis eller fra $25/md (Pro)'
where slug = 'bolt-new' and locale = 'da';
update public.tools set pricing_display = 'Free or from $25/mo (Pro)'
where slug = 'bolt-new' and locale = 'en';

-- ChatGPT
update public.tools set
  pricing_display = 'Gratis, Go $8/md, Plus $20/md eller Business fra $25/bruger/md',
  description = 'ChatGPT er den mest udbredte AI-assistent og en alsidig forretningspartner: Den kan analysere data, skrive og redigere indhold, generere billeder og løse opgaver i flere trin som agent. Med egne GPTs kan du bygge specialiserede assistenter til jeres faste arbejdsgange.',
  key_features = array['Avanceret ræsonnering med OpenAIs nyeste GPT-modeller', 'Custom GPTs: Byg egne assistenter til specifikke arbejdsgange uden kode', 'Billedgenerering og agent-tilstand til opgaver i flere trin']
where slug = 'chatgpt' and locale = 'da';
update public.tools set
  pricing_display = 'Free, Go $8/mo, Plus $20/mo or Business from $25/user/mo',
  description = 'ChatGPT is the most widely used AI assistant and a versatile business partner: it can analyse data, write and edit content, generate images and complete multi-step tasks as an agent. With custom GPTs you can build specialised assistants for your recurring workflows.',
  key_features = array['Advanced reasoning with OpenAI''s latest GPT models', 'Custom GPTs: Build assistants for specific workflows without code', 'Image generation and agent mode for multi-step tasks']
where slug = 'chatgpt' and locale = 'en';

-- Claude
update public.tools set
  pricing_display = 'Gratis, Pro $20/md eller Max fra $100/md',
  description = 'Claude er kendt for sin naturlige skrivestil, stærke kodeevner og meget store kontekstvindue. For virksomheder skaber den værdi gennem præcis dokumentanalyse, kodning med Claude Code og design, slides og dokumenter direkte i samtalen.',
  key_features = array['Artifacts: Interaktive dokumenter, apps, designs og slides direkte i chatten', 'Op til 1M tokens kontekst på de nyeste modeller: hele manualer eller kodebaser', 'Claude Code: Agentisk kodning i terminal, IDE og browser']
where slug = 'claude-anthropic' and locale = 'da';
update public.tools set
  pricing_display = 'Free, Pro $20/mo or Max from $100/mo',
  description = 'Claude is known for its natural writing style, strong coding skills and very large context window. For businesses it delivers value through precise document analysis, coding with Claude Code, and designs, slides and documents created right in the conversation.',
  key_features = array['Artifacts: Interactive documents, apps, designs and slides right in the chat', 'Up to 1M tokens of context on the latest models: entire manuals or codebases', 'Claude Code: Agentic coding in the terminal, IDE and browser']
where slug = 'claude-anthropic' and locale = 'en';

-- Claude Design (standalone site closes 14 Dec 2026; now part of Claude)
update public.tools set
  external_url = 'https://claude.com/product/design',
  badges = array['recommended'],
  pricing_display = 'Inkluderet i alle Claude-planer; designsystemer kræver betalt plan',
  description = 'Claude Design lader dig generere brugergrænseflader, prototyper, slides og designsystemer gennem naturlig samtale med Claude. Designs laves nu som artifacts direkte i almindelige Claude-samtaler – den selvstændige side på claude.ai/design lukker 14. december 2026. Integrér eget designsystem og eksportér til kode. Læs vores fulde guide her: /articles/claude-design-guide',
  key_features = array['Designs, prototyper og slides direkte i Claude-samtalen', 'Integration med eget designsystem og brand-tokens', 'Eksport til kode (HTML/CSS/React)', 'Tilgængelig på alle Claude-planer, også Free', 'Multi-skærms prototyper og flows i én samtale']
where slug = 'claude-design' and locale = 'da';
update public.tools set
  external_url = 'https://claude.com/product/design',
  badges = array['recommended'],
  pricing_display = 'Included in all Claude plans; design systems require a paid plan',
  description = 'Claude Design lets you generate user interfaces, prototypes, slides and design systems through natural conversation with Claude. Designs are now created as artifacts in regular Claude conversations – the standalone site at claude.ai/design closes on 14 December 2026. Bring your own design system and export to code. Read our full guide here: /articles/claude-design-guide',
  key_features = array['Designs, prototypes and slides right in the Claude conversation', 'Integration with your own design system and brand tokens', 'Export to code (HTML/CSS/React)', 'Available on all Claude plans, including Free', 'Multi-screen prototypes and flows in one conversation']
where slug = 'claude-design' and locale = 'en';

-- ElevenLabs
update public.tools set
  pricing_display = 'Gratis eller fra $6/md (Starter)',
  key_features = array['Eleven v4: Mere udtryksfulde stemmer på 90+ sprog', 'Voice Cloning: Klon din egen stemme på minutter', 'Speech-to-Speech: Skift stemme men bevar følelsen']
where slug = 'elevenlabs' and locale = 'da';
update public.tools set
  pricing_display = 'Free or from $6/mo (Starter)',
  key_features = array['Eleven v4: More expressive voices in 90+ languages', 'Voice Cloning: Clone your own voice in minutes', 'Speech-to-Speech: Change the voice but keep the emotion']
where slug = 'elevenlabs' and locale = 'en';

-- Freepik AI -> Magnific (rebranded April 2026)
update public.tools set
  name = 'Magnific (tidl. Freepik AI)',
  external_url = 'https://www.magnific.com/',
  pricing_display = 'Betalt abonnement fra ca. $15/md; kommerciel brug kræver betalt plan',
  description = 'Freepiks AI-platform hedder nu Magnific. Den samler billed- og videogenerering, opskalering og redigering med flere AI-modeller ét sted, så marketingteams kan skabe og tilpasse grafik i én sammenhængende arbejdsgang.'
where slug = 'freepik-ai' and locale = 'da';
update public.tools set
  name = 'Magnific (formerly Freepik AI)',
  external_url = 'https://www.magnific.com/',
  pricing_display = 'Paid plans from about $15/mo; commercial use requires a paid plan',
  description = 'Freepik''s AI platform is now called Magnific. It brings image and video generation, upscaling and editing with multiple AI models into one place, so marketing teams can create and adapt graphics in a single workflow.'
where slug = 'freepik-ai' and locale = 'en';

-- Gamma
update public.tools set pricing_display = 'Gratis eller fra $9/md (Plus, årlig betaling)'
where slug = 'gamma' and locale = 'da';
update public.tools set pricing_display = 'Free or from $9/mo (Plus, billed yearly)'
where slug = 'gamma' and locale = 'en';

-- Google AI Studio
update public.tools set
  pricing_display = 'Gratis for Flash-modeller (inden for kvoter); betaling efter forbrug',
  description = 'AI Studio er Googles værktøj til at teste og bygge med de nyeste Gemini-modeller. Det giver adgang til et kontekstvindue på 1M tokens, ideelt til analyse af store dokumenter, kode og video. Bemærk, at data på gratisniveauet kan bruges til produktforbedring.',
  key_features = array['1M kontekstvindue: Analysér store datasæt, kodebaser eller lange videoer', 'API Key Management: Nem overgang fra prototype til produktion']
where slug = 'google-ai-studio' and locale = 'da';
update public.tools set
  pricing_display = 'Free for Flash models (within quotas); pay as you go',
  description = 'AI Studio is Google''s tool for testing and building with the latest Gemini models. It offers a 1M-token context window, ideal for analysing large documents, code and video. Note that data on the free tier may be used for product improvement.',
  key_features = array['1M context window: Analyse large datasets, codebases or long videos', 'API Key Management: Easy transition from prototype to production']
where slug = 'google-ai-studio' and locale = 'en';

-- Google Gemini
update public.tools set pricing_display = 'Gratis eller 169 kr/md (Google AI Pro)'
where slug = 'google-gemini' and locale = 'da';
update public.tools set pricing_display = 'Free or $19.99/mo (Google AI Pro)'
where slug = 'google-gemini' and locale = 'en';

-- Google Stitch
update public.tools set pricing_display = 'Gratis med daglige kreditter (Google Labs)'
where slug = 'google-stitch' and locale = 'da';
update public.tools set pricing_display = 'Free with daily credits (Google Labs)'
where slug = 'google-stitch' and locale = 'en';

-- Grok (xAI)
update public.tools set
  external_url = 'https://grok.com/',
  pricing_display = 'Gratis (begrænset) eller fra $30/md (SuperGrok)',
  description = 'Grok differentierer sig ved at have adgang til realtidsstrømme fra X. For erhvervslivet er det et værktøj til trend-analyse, brand-monitorering og nyhedsovervågning. Grok findes på grok.com, i egne apps og i X.',
  key_features = array['Real-time Knowledge: Adgang til live data fra X (tidligere Twitter)', 'DeepSearch: Research i flere trin med kilder', 'Hurtig responstid og aktuelle begivenheder']
where slug = 'grok-xai' and locale = 'da';
update public.tools set
  external_url = 'https://grok.com/',
  pricing_display = 'Free (limited) or from $30/mo (SuperGrok)',
  description = 'Grok stands out with access to real-time streams from X. For businesses it is a tool for trend analysis, brand monitoring and news tracking. Grok is available at grok.com, in its own apps and in X.',
  key_features = array['Real-time Knowledge: Access to live data from X (formerly Twitter)', 'DeepSearch: Multi-step research with sources', 'Fast response times and current events']
where slug = 'grok-xai' and locale = 'en';

-- HeyGen
update public.tools set
  pricing_display = 'Gratis prøve eller fra $29/md (Creator)',
  key_features = array['Avatar V: HeyGens mest naturtro avatar-model', 'Video Translation: Oversæt video og synkronisér læber', 'Custom Avatars: Lav en digital kopi af dig selv']
where slug = 'heygen' and locale = 'da';
update public.tools set
  pricing_display = 'Free trial or from $29/mo (Creator)',
  key_features = array['Avatar V: HeyGen''s most lifelike avatar model', 'Video Translation: Translate video and sync lips', 'Custom Avatars: Create a digital copy of yourself']
where slug = 'heygen' and locale = 'en';

-- Ideogram
update public.tools set
  pricing_display = 'Gratis eller fra $20/md (Plus)',
  key_features = array['Typography Engine: Perfekt stavet tekst i billeder', 'Præcis redigering: Ideogram 4.6 med output op til 4K', 'Magic Prompt: Hjælper med at udbygge dine korte prompts']
where slug = 'ideogram' and locale = 'da';
update public.tools set
  pricing_display = 'Free or from $20/mo (Plus)',
  key_features = array['Typography Engine: Perfectly spelled text in images', 'Precise editing: Ideogram 4.6 with output up to 4K', 'Magic Prompt: Expands your short prompts']
where slug = 'ideogram' and locale = 'en';

-- Lovable
update public.tools set pricing_display = 'Gratis eller fra $25/md (Pro)'
where slug = 'lovable' and locale = 'da';
update public.tools set pricing_display = 'Free or from $25/mo (Pro)'
where slug = 'lovable' and locale = 'en';

-- Microsoft Copilot
update public.tools set
  pricing_display = 'Copilot Chat gratis; Microsoft 365 Copilot fra $21/bruger/md (Business) eller $30 (Enterprise)',
  description = 'Copilot bringer avancerede AI-modeller ind i Microsoft 365. Forretningsværdien ligger i lynhurtig opsummering af Teams-møder, udkast til PowerPoints og dataanalyse i Excel – med virksomhedens egne data og sikkerhed.'
where slug = 'microsoft-copilot' and locale = 'da';
update public.tools set
  pricing_display = 'Copilot Chat free; Microsoft 365 Copilot from $21/user/mo (Business) or $30 (Enterprise)',
  description = 'Copilot brings advanced AI models into Microsoft 365. The business value lies in fast Teams meeting summaries, PowerPoint drafts and data analysis in Excel – grounded in your organisation''s own data and security.'
where slug = 'microsoft-copilot' and locale = 'en';

-- Midjourney
update public.tools set
  pricing_display = 'Fra $10/md (Basic); virksomheder over $1 mio. i omsætning skal bruge Pro',
  key_features = array['V8.2: Fotorealistiske og kunstneriske outputs', 'Video: Animer billeder til korte klip', 'Web Editor: Redigér billeder direkte i browseren']
where slug = 'midjourney' and locale = 'da';
update public.tools set
  pricing_display = 'From $10/mo (Basic); companies over $1M revenue need Pro',
  key_features = array['V8.2: Photorealistic and artistic outputs', 'Video: Animate images into short clips', 'Web Editor: Edit images directly in the browser']
where slug = 'midjourney' and locale = 'en';

-- NotebookLM
update public.tools set
  pricing_display = 'Gratis; højere grænser med Google AI Pro',
  key_features = array['Source-Grounded: Svarer kun baseret på dine kilder', 'Audio og Video Overviews: Gør noter til podcast eller forklaringsvideo', 'Slides, rapporter, quizzer og flashcards fra dine kilder']
where slug = 'notebooklm' and locale = 'da';
update public.tools set
  pricing_display = 'Free; higher limits with Google AI Pro',
  key_features = array['Source-Grounded: Answers only from your sources', 'Audio and Video Overviews: Turn notes into a podcast or explainer video', 'Slides, reports, quizzes and flashcards from your sources']
where slug = 'notebooklm' and locale = 'en';

-- Perplexity
update public.tools set
  key_features = array['Real-time Search: Gennemsøger internettet for de nyeste data', 'Citations: Direkte links til alle anvendte kilder for faktatjek', 'Comet: Gratis AI-browser med assistent']
where slug = 'perplexity-ai' and locale = 'da';
update public.tools set
  key_features = array['Real-time Search: Searches the web for the latest data', 'Citations: Direct links to every source for fact-checking', 'Comet: Free AI browser with a built-in assistant']
where slug = 'perplexity-ai' and locale = 'en';

-- Sora: app closed 26 Apr 2026, API closed 24 Sep 2026 -> unpublish
update public.tools set
  published = false,
  badges = '{}',
  pricing_display = 'Lukket af OpenAI i 2026',
  description = 'OpenAI lukkede Sora-appen i april 2026 og API''et i september 2026. Værktøjet er derfor fjernet fra kataloget.'
where slug = 'sora-openai' and locale = 'da';
update public.tools set
  published = false,
  badges = '{}',
  pricing_display = 'Discontinued by OpenAI in 2026',
  description = 'OpenAI closed the Sora app in April 2026 and the API in September 2026. The tool has therefore been removed from the catalogue.'
where slug = 'sora-openai' and locale = 'en';

-- Suno
update public.tools set
  key_features = array['Full Song Generation: Tekst, melodi og vokal i ét (v6)', 'Style Prompting: Vælg præcis genre og stemning', 'Pro: 20 downloads/md og kommercielle rettigheder']
where slug = 'suno-ai' and locale = 'da';
update public.tools set
  key_features = array['Full Song Generation: Lyrics, melody and vocals in one (v6)', 'Style Prompting: Choose the exact genre and mood', 'Pro: 20 downloads/mo and commercial rights']
where slug = 'suno-ai' and locale = 'en';

-- Synthesia
update public.tools set
  pricing_display = 'Fra $29/md (Starter; $18/md ved årlig betaling)',
  key_features = array['125+ stock-avatarer (flere på højere planer)', 'AI Video Assistant: Skaber scripts og layouts automatisk']
where slug = 'synthesia' and locale = 'da';
update public.tools set
  pricing_display = 'From $29/mo (Starter; $18/mo billed yearly)',
  key_features = array['125+ stock avatars (more on higher plans)', 'AI Video Assistant: Creates scripts and layouts automatically']
where slug = 'synthesia' and locale = 'en';

-- Udio: downloads disabled since Oct 2025 -> drop "recommended"
update public.tools set
  badges = array['tried_tested'],
  pricing_display = 'Gratis eller fra $10/md (Standard)',
  description = 'Udio er kendt for høj lydkvalitet og musikalsk forståelse. Efter et forlig med Universal Music har Udio siden oktober 2025 slået download af numre fra, og en licenseret platform er på vej. Brug det derfor til idéer og skitser – ikke til færdige filer.',
  key_features = array['High-Fidelity Audio: Studie-kvalitet lyd', 'Extend Tracks: Udbyg dine sange bid for bid', 'Bemærk: Download af lyd er p.t. slået fra']
where slug = 'udio' and locale = 'da';
update public.tools set
  badges = array['tried_tested'],
  pricing_display = 'Free or from $10/mo (Standard)',
  description = 'Udio is known for high audio quality and musical understanding. Following a settlement with Universal Music, Udio has disabled track downloads since October 2025, and a licensed platform is on the way. Use it for ideas and sketches rather than finished files.',
  key_features = array['High-Fidelity Audio: Studio-quality sound', 'Extend Tracks: Build out your songs piece by piece', 'Note: Audio downloads are currently disabled']
where slug = 'udio' and locale = 'en';

-- Grok Bot: add the missing English row
insert into public.tools (slug, name, tagline, description, icon_url, categories, badges, key_features, pricing_display, external_url, featured, published, locale, sort_order)
select slug, name,
  'AI agents that work in your apps and on websites',
  'Grok Bot lets you hand research, content work and other multi-step tasks to AI agents. They use a shared cloud computer with a browser, files and a terminal, and can collaborate on the task. You set goals and limits, follow the work and approve actions with consequences. Start with a well-defined task and check the result. All your Bots share files and logins on the computer, so only grant the access they need.',
  icon_url, categories, badges,
  array['Works across apps and websites with a browser, files and a terminal.', 'Several Bots can coordinate and continue tasks while your own computer is off.', 'Can pause for approval and save repeatable workflows as routines.'],
  'Requires a qualifying paid Cursor or SuperGrok plan; usage depends on the plan',
  external_url, featured, published, 'en', sort_order
from public.tools
where slug = 'grok-bot' and locale = 'da'
  and not exists (select 1 from public.tools where slug = 'grok-bot' and locale = 'en');

commit;

// WIDEi Films v2: every word on the site, in one file, so it can be read and corrected in one place.
// Facts (titles, broadcasters, roles, formats, years, awards) still come from js/projects.js and
// js/press.js, which are generated from data/. Nothing here adds a claim that is not in data/.
window.WIDEI_COPY = {

  // ---- For search engines and AI tools (never shown on the page) ------------------------------
  // site.js turns this into structured data (schema.org JSON-LD). The address is the area only, never a street.
  site: {
    url: "https://widei-films.com/",
    name: "WIDEi Films",
    description: "Documentary editing and post-production in Ealing, London, for broadcasters and streamers including Netflix, the BBC, HBO, Sky, Channel 4 and National Geographic. Founded at Ealing Studios in 2004.",
    email: "taimur@widei-films.com",
    founded: "2004", foundedAt: "Ealing Studios, London",
    locality: "Ealing", region: "London", country: "GB",
    services: ["Documentary editing", "Offline editing", "Online editing and finishing", "Post-production", "Broadcast delivery"],
    founder: { name: "Taimur Khan", jobTitle: "Editor and director", url: "https://taimurkhan.com" },
    // Cloudflare Web Analytics token (Cloudflare dashboard -> Analytics & Logs -> Web Analytics). Empty: no analytics.
    // widei-films.com site (created 2026-02-22, auto-install on: Cloudflare also injects it when proxied; site.js
    // skips its own copy when the beacon is already on the page, so a visit is counted once)
    analyticsToken: "14505daf14c043138e3caec341395aed"
  },

  // ---- Home: the brief ----------------------------------------------------------------------
  // The visitor completes one sentence and the credits below rebuild to match it.
  // The sentence reads: lead + genre.say + format.say + forWord + broadcaster.say + "."
  brief: {
    // headline, the paragraph under it, and the line that leads into the sentence
    what: "Telling stories is a craft.",
    sub: "We bring the experience, creative judgement and technical expertise to make them work on screen, from the first cut to the final finish.",
    ask: "Let’s see how we can help you tell your next story.",
    lead: "I’m making",
    forWord: "for",
    credits: "See all credits",
    genres: [
      { key: "", say: "a documentary", name: "Any documentary" },
      { key: "crime", say: "a true-crime", name: "True crime and courtroom" },
      { key: "current", say: "a current-affairs", name: "Current affairs" },
      { key: "science", say: "a science", name: "Science and engineering" },
      { key: "history", say: "a history", name: "History and archaeology" },
      { key: "people", say: "an observational", name: "Observational" },
      { key: "life", say: "a food and travel", name: "Food, travel and lifestyle" },
      { key: "music", say: "a music", name: "Music and entertainment" },
      { key: "drama", say: "a drama", name: "Drama, shorts and art" },
      { key: "promo", say: "a promo", name: "Promos and commercials" }
    ],
    formats: [
      { key: "", say: "film or series", name: "Film or series" },
      { key: "series", say: "series", name: "Series" },
      { key: "single", say: "single film", name: "Single film" }
    ],
    anyBroadcaster: "any broadcaster",
    // key = the text looked for in a credit's broadcaster line; logo = file slug in img/logos
    broadcasters: [
      { key: "Netflix", say: "Netflix", logo: "netflix" }, { key: "Sky", say: "Sky", logo: "sky" }, { key: "BBC", say: "the BBC", logo: "bbc" },
      { key: "HBO", say: "HBO", logo: "hbo" }, { key: "Channel 4", say: "Channel 4", logo: "channel-4" }, { key: "Channel 5", say: "Channel 5", logo: "channel-5" },
      { key: "National Geographic", say: "National Geographic", logo: "national-geographic" }, { key: "Discovery", say: "Discovery", logo: "discovery" },
      { key: "Al Jazeera", say: "Al Jazeera", logo: "al-jazeera" }, { key: "ITV", say: "ITV", logo: "itv" }, { key: "MTV", say: "MTV", logo: "mtv" },
      { key: "CNN", say: "CNN", logo: "cnn" }, { key: "VICE", say: "VICE", logo: "vice" }
    ],
    // What the page says back. {n} = how many credits, {names} = up to three titles, newest first.
    open: "These are the films and series we have cut most recently. Change the sentence and the page changes with it.",
    one: "We have cut one like that: {names}.",
    many: "We have cut {n} like that. Most recently {names}.",
    near: "We have not cut exactly that yet. The {n} closest are below, starting with {names}.",
    step: "Step {n} of {t}",        // shown under the picture while it resolves
    more: "and {n} more in the full credits",
    send: "Send us this brief",
    mailSubject: "Editor enquiry",
    mailBody: "{sentence}\n\nDates:\nNumber and length of episodes:\nWhere the cut stands:\n",
    // Newest work first. Everything not listed follows in the order of the credit list.
    recent: ["toughest-forces-on-earth", "battle-for-angkor-wat", "russell-murders", "why-trains-crash", "engineering-europe", "lost-treasures-of-the-bible",
             "geordie-stories-nathan-and-dad", "22-kids-and-counting", "wagatha-christie", "johnny-vs-amber-s2", "johnny-vs-amber-s1", "criminal-planet"],
    // Series or single film is read from the credit's format ("2 x 45'" is a series). These credits are
    // episodes we cut from a series, so their format reads as one film: they show for both.
    formatBoth: ["johnny-vs-amber-s2", "police-night-shift-999", "murder-of-charlene-downes", "22-kids-and-counting", "me-and-my-mum",
                 "secrets-of-your-supermarket-shop", "your-garden-made-perfect"],
    // Which kinds of film each credit is. A credit can be listed under several genres and then
    // shows for each of them (Mexico's Drug War is crime and current affairs). The NDA title is left out on purpose.
    genreOf: {
      crime: ["russell-murders", "johnny-vs-amber-s1", "johnny-vs-amber-s2", "wagatha-christie", "the-talwars", "criminal-planet", "killer-at-the-crime-scene",
              "police-night-shift-999", "murder-of-charlene-downes", "traffic-cops", "mexicos-drug-war", "bengali-detective", "stolen-brides"],
      current: ["battle-for-angkor-wat", "mexicos-drug-war", "chinas-fake-boyfriends", "forgotten-dead", "passport-hyderabad",
                "antipsychotic-drugs-in-children", "stolen-brides", "nip-tuck-kabul", "iraq-britain-timeline", "in-the-firing-line", "maggie-and-i", "the-giants",
                "jhpiego", "democracy-in-flames", "prince-naseem-guide-to-islam", "power-bbc", "bbc-lifeline", "criminal-planet", "murder-of-charlene-downes",
                "why-trains-crash"],
      science: ["why-trains-crash", "engineering-europe", "the-gene-code", "seconds-from-disaster-chernobyl", "seconds-from-disaster-guadalajara",
                "worlds-biggest-airplane-a380", "can-dogs-smell-cancer", "iceland-ponies"],
      history: ["lost-treasures-of-the-bible", "ark-revealed", "shroud-of-turin", "hood-and-bismarck", "greatest-tombs-and-mummies", "quest-for-gold-egypt",
                "myths-magic-and-monsters", "war-movie", "iraq-britain-timeline", "seconds-from-disaster-chernobyl", "seconds-from-disaster-guadalajara"],
      // Undercover Doctor is an observational documentary, not current affairs
      people: ["toughest-forces-on-earth", "geordie-stories-nathan-and-dad", "22-kids-and-counting", "bengali-detective", "me-and-my-mum", "jack-osbourne-adrenaline-junkie",
               "charlotte-church-teen-angel", "www-porn", "diversity-in-motion", "party-guru", "king-of-diamonds", "just-add-moves",
               "undercover-doctor-cure-me-im-gay", "traffic-cops", "police-night-shift-999", "chinas-fake-boyfriends", "nip-tuck-kabul", "in-the-firing-line",
               "democracy-in-flames", "jhpiego", "forgotten-dead", "maggie-and-i"],
      life: ["farming-the-wild", "secrets-of-your-supermarket-shop", "your-garden-made-perfect", "wild-table-canada", "valentine-warner-eats-scandinavia",
             "business-traveller", "design-360", "cnn-magazine-shows", "word-on-the-street", "antigua-sailing", "welcome-to-london"],
      music: ["greatest-80s-90s-pop-videos", "the-who-royal-albert-hall", "boyzone-live", "fuji-rock-festival-2002", "asakusa-inta", "simply-red-tour", "bisshi-take-off",
              "dj-marky-i-like-it", "thee-michelle-gun-elephant", "imelda-may-julien-temple", "zee-ptv-indus", "now-com", "twi-festivals"],
      drama: ["mish-saheb-aflam", "mile-high","rosbeef", "swinging-with-finkles", "tina-goes-to-town", "midnight", "king-size", "high-stakes", "jerry-love", "lingo-bingo", "playing-dead",
              "tim-macmillan-time-slice", "birds-at-sea", "world-view", "kiss-my-newman"],
      promo: ["zahia-dehar-bionic", "bbc-one-show-films", "discovery-documentaries-spots", "muzono-golf", "gillette-arctic-ice", "road-to-davos", "snare-campaign"]
    }
  },

  // ---- Home: section headings ----------------------------------------------------------------
  selected: { title: "Selected edits", note: "Recent and best-known credits. Choose a poster for the role, the format and the press.", all: "All credits" },
  timeline: { title: "Our history", note: "Each year to scale. Drag sideways or step through the eras; a clip with a play mark opens the film.", story: "The full story",
    lanes: ["Edit and finishing", "Production", "Festivals and press"], nopic: "No picture from these years yet",
    prev: "Earlier", next: "Later", credit: "credit", credits: "credits", toEra: "Shows this era below the timeline",
    skip: ["twi-festivals", "iceland-ponies"] },   // credits kept off the timeline (still on the Work page)
  proof: { title: "We have worked with", broadcasters: "Broadcasters and streamers", companies: "Production companies" },

  // ---- Home and About: what we do ------------------------------------------------------------
  services: [
    { key: "edit", name: "Edit",
      text: "Offline editing for series and single films: crime, current affairs, science, history and observational. We work from rushes and archive to a locked cut, at Ealing or remotely." },
    { key: "finishing", name: "Finishing",
      text: "Online editing, finishing and delivery to broadcaster spec. We also recut and re-score films for other territories." },
    { key: "production", name: "Production",
      text: "We have directed, produced and shot our own films in the UK, Pakistan, Jordan, the US and France. That experience comes into the cutting room with us." }
  ],

  // the small-screen menu button (site.js, HEADER MENU)
  menu: { open: "Menu", close: "Close" },
  contact: {
    title: "Have a film that needs an editor?",
    text: "Tell us the dates, the format and where the cut stands.",
    // The enquiry form (site.js, ENQUIRY). endpoint = the Apps Script web-app /exec link from
    // apps-script/widei-enquiries (adds a row to the Sheet and emails Taimur). Empty: Send opens a prefilled email.
    endpoint: "https://script.google.com/macros/s/AKfycbzcL5OkumXsCCjv3lXhQcPweBOMqd53XUxhKGAPZM1nNBuRgJthKUIh2TwPfZBNQCcOig/exec",
    name: "Name", email: "Email", message: "Message", hint: "Dates, format, where the cut stands",
    send: "Send", sending: "Sending…",
    missing: "Please add your name and a valid email.",
    thanks: "Thank you. Your message is with us and we will reply soon.",
    failed: "That did not send. Please email taimur@widei-films.com.",
    mailSubject: "Enquiry from {name}"
  },

  // ---- About ---------------------------------------------------------------------------------
  about: {
    title: "About",
    intro: [
      "WIDEi Films is an editing and post-production company based in Ealing, London. Founded at Ealing Studios in 2004, it is run by the editor and director Taimur Khan.",
      "Most of our work is documentary and factual television: series and single films for broadcasters and streamers, cut for the production companies that make them. The company grew out of a decade of directing and producing, with filming experience in the UK, Pakistan, Jordan, the US and France."
    ],
    historyTitle: "History",
    pressTitle: "Press",
    fullText: "Read the full text",
    pressNote: "Interviews and features about WIDEi Films, followed by coverage of the films we have worked on.",
    coverageTitle: "Coverage of the films"
  },

  // ---- History: one chapter per era. Used by the home timeline and the About page. ------------
  // from / to: the era's years, back to back with no overlap (its label is made from them).
  // clips: [lane (0 edit and finishing, 1 production, 2 festivals and press), label, project id or null,
  //         optional year or "from-to"; without one a credit sits on its own year, anything else on the era's first year]
  // Every other credit with a year in data/projects.json is added to the timeline on its own.
  chapters: [
    // 1990s facts: Dawn, 27 July 1997 (bands, first programme 1994, Zabar-dass, London ratings); Video
    // Count Down (the "VCD") and Zabar-dass grew into Indus Music (2001), relaunched as MTV Pakistan in 2006; context: NTM's private
    // slot (1990) and satellite channels arriving in the early 1990s, the pop boom after 1988 (Dawn, Wikipedia).
    { id: "1990", from: 1990, to: 1991, head: "A teenage rock star in Karachi",
      text: "Taimur plays in Karachi rock bands, Collage and Jazba among them, in the pop boom that followed 1988, when bands filled the charts and Pakistan's first private television slot opened.",
      image: { src: "img/history/karachi-band-early-1990s.jpg", cap: "With musician friends in Karachi, early 1990s" },
      clips: [[1, "Collage and Jazba", null, "1990-1991"]] },
    { id: "1992", from: 1992, to: 1996, head: "Television that broke the rules",
      text: "Taimur produces and directs as private and satellite channels broke the state broadcaster's hold, for a generation choosing what it watched. Video Count Down Zabar-dass mixed the charts with skits, street pieces, concerts and phone-ins, reached the top five of London's Asian ratings, and grew into Indus Music, the channel that became MTV Pakistan. Over 200 hours for Zee TV and PTV, and 70 music promos.",
      image: { src: "img/history/taimur-beach-1990s.jpg", cap: "Taimur on the beach, mid-1990s" },
      clips: [[1, "Zee TV and PTV", "zee-ptv-indus"], [1, "Video Count Down Zabar-dass", null, 1994], [1, "Grew into MTV Pakistan", null, 1996], [2, "Dawn profile, 1997", null, 1997]] },
    { id: "jinnah", from: 1997, to: 1997, head: "Jinnah, with Christopher Lee",
      text: "Location manager on Jamil Dehlavi's Jinnah, shot in Pakistan with Christopher Lee as Jinnah and Shashi Kapoor, managing the locations and thousands of extras. Lee later called it the most important film he made. He told Taimur: “Young man, I have heard about you. You are wasting yourself here.” Taimur left for the UK.",
      image: { src: "img/history/jinnah-1997-christopher-lee-karachi-beach.jpg", cap: "With Christopher Lee on set, Karachi beach, 1997" },
      clips: [[1, "Jinnah, location manager", null, 1997]] },
    { id: "1998", from: 1998, to: 1999, head: "Teaching the cut",
      text: "Head of post-production and training at YCTV, Youth Culture Television, Sabrina Guinness's West London charity giving teenagers their start in television. The actors Ama K. Abebrese and Javone Prince began there. Taimur runs its weekly half-hour show, made by young filmmakers.",
      clips: [[0, "YCTV weekly show", null, "1998-1999"], [1, "King Size, Film Four", "king-size"]] },
    { id: "2000", from: 2000, to: 2001, head: "Television moves online",
      text: "More than 70 short films and 30 half-hour shows for Now.com, one of the first online TV channels.",
      clips: [[0, "Now.com", "now-com"]],
      notPic: ["prince-naseem-guide-to-islam"] },
    { id: "2002", from: 2002, to: 2002, head: "Fuji Rock and bullet time",
      text: "Two films from inside Japan's Fuji Rock Festival for Channel 4, with Red Hot Chili Peppers, the Chemical Brothers and Joe Strummer. War Movie for the Imperial War Museum. Time-slice sequences built with Tim Macmillan, who invented the effect better known as bullet time. Taimur founds Blueberry Creatives, a talent agency placing editors, designers and directors with broadcasters; it runs for twelve years and is sold in 2014.",
      clips: [[0, "Fuji Rock Festival, Channel 4", "fuji-rock-festival-2002"], [0, "War Movie", "war-movie"], [0, "Time-slice with Tim Macmillan", "tim-macmillan-time-slice"], [1, "Blueberry Creatives, 2002 to 2014", null, "2002-2014"]] },
    { id: "2003", from: 2003, to: 2003, head: "CNN London",
      text: "Three years cutting CNN's magazine shows from London: Design 360, Business Traveller, and the fashion and architecture strands. Mile High for Sky One runs alongside.",
      clips: [[0, "CNN: Design 360, Business Traveller", "cnn-magazine-shows", "2003-2006"], [0, "Mile High, Sky One", "mile-high"]] },
    { id: "2004", from: 2004, to: 2005, head: "WIDEi is born at Ealing Studios",
      text: "WIDEi Films is born at Ealing Studios, as a post-production house for broadcasters and independent producers, and is based there until 2010. Rosbeef, with David Ginola, premieres during the Cannes Film Festival and wins the Prix Coup de Cœur Canal+ in Dijon.",
      image: { src: "img/history/ealing-studios-white-house.jpg", cap: "The White House at Ealing Studios. Photo: Ewan Munro, CC BY-SA 2.0" },
      clips: [[0, "Rosbeef", "rosbeef"], [2, "Prix Coup de Cœur Canal+", "rosbeef"], [2, "Mr. magazine interview", null]] },
    { id: "abroad", from: 2006, to: 2007, head: "Jordan, Pakistan and the Basque Country",
      text: "Mish Saheb Aflam, a twelve-part Arabic series for the Royal Film Commission of Jordan. Democracy in Flames, directed and shot in Pakistan. In the Firing Line, in Spanish, on Basque politicians living under ETA threat. Programmes in Arabic, Spanish, French and Chinese.",
      // the thumbnail is the headline (the page is too tall to crop well); a click opens the whole article
      image: { src: "img/press/jo-magazine-2006-the-great-khan-top.jpg", cap: "“The Great Khan”, JO Magazine, May 2006", set: [
        { src: "img/press/jo-magazine-2006-the-great-khan.jpg", cap: "“The Great Khan”, JO Magazine, May 2006" }] },
      clips: [[0, "Mish Saheb Aflam", "mish-saheb-aflam"], [0, "In the Firing Line", "in-the-firing-line"], [1, "Democracy in Flames", "democracy-in-flames"], [2, "JO Magazine, 2006", null, 2006]] },
    { id: "2009", from: 2008, to: 2009,
      image: { src: "img/history/laal-main-nay-kaha-2008.jpg", cap: "Laal, “Main Nay Kaha”, April 2008" }, head: "Arena shows and Julien Temple's Imelda May videos",
      text: "Boyzone live at the Manchester Arena for Sky One. Post-production on Julien Temple's Imelda May videos. Road to Davos for the British Council. Lingo Bingo at the Cannes Short Film Corner, and Democracy in Flames at the Frontline Club.\n\nWhile making that film, Taimur produced Laal’s song “Main Nay Kaha”, set to Habib Jalib’s poem, and shot its video in a few hours outside the band’s London tower block, effectively launching the band. Laal is now known across Pakistan for its protest songs on the poetry of Faiz Ahmed Faiz and Habib Jalib.\n\nPosted on WIDEi’s YouTube channel in April 2008, the video passed 40,000 views in its first week, was played on Geo and became a song of the Lawyers’ Movement. Friends in Pakistan told him: “Even when you are not here, you are still making history.”",
      clips: [[0, "Boyzone Live, Sky One", "boyzone-live"], [0, "Imelda May, Julien Temple", "imelda-may-julien-temple"], [0, "Road to Davos", "road-to-davos"], [1, "Lingo Bingo", "lingo-bingo"], [1, "Laal, “Main Nay Kaha”: song and video", null, 2008], [2, "Frontline Club, Prospect", "democracy-in-flames", 2008]] },
    // 2010 on: years from the broadcast dates (TVmaze premieres, broadcaster pages), since the credits list leaves most undated.
    { id: "2010", from: 2010, to: 2011, head: "Sundance, Berlin and the Grierson",
      text: "Mexico's Drug War, for BBC Two's This World, becomes BBC Worldwide's highest-grossing current affairs film. The Bengali Detective plays Sundance and Berlin, goes to HBO and wins the Grierson for Best Documentary. The Gene Code for the BBC.\n\nTaimur founds Skylightit.com, a cloud platform for freelancers and agencies to run projects, time billing and invoicing, featured on BBC Click and in The Guardian’s Small Business Network, with a founder interview in FT Adviser.\n\nIn November 2011, at the G20 summit in Cannes, he produces video for Emerging Markets: interviews with high-level officials and the story around the summit as it unfolds.",
      // set: every picture the era's photo opens in the viewer, the photo itself first
      image: { src: "img/history/g20-cannes-2011-1783.jpg", cap: "G20 summit, Cannes, November 2011", set: [
        { src: "img/history/g20-cannes-2011-1783.jpg", cap: "G20 summit, Cannes, November 2011" },
        { src: "img/history/g20-cannes-2011-1788.jpg", cap: "The press centre, G20 Cannes" },
        { src: "img/history/g20-cannes-2011-1789.jpg", cap: "The press centre, G20 Cannes" },
        { src: "img/history/g20-cannes-2011-1790.jpg", cap: "The press centre, G20 Cannes" },
        { src: "img/history/g20-cannes-2011-1793.jpg", cap: "The press centre, G20 Cannes" },
        { src: "img/history/g20-cannes-2011-1794.jpg", cap: "The press centre, G20 Cannes" },
        { src: "img/history/g20-cannes-2011-1795.jpg", cap: "The press centre, G20 Cannes" },
        { src: "img/history/g20-cannes-2011-1801.jpg", cap: "The feeding point, G20 Cannes" },
        { src: "img/history/skylight-bbc-click-kate-russell-2011.jpg", cap: "Kate Russell reviews Skylight on BBC Click, 2011" }] },
      clips: [[0, "Mexico's Drug War", "mexicos-drug-war"], [0, "The Bengali Detective", "bengali-detective"], [0, "The Gene Code", "the-gene-code"], [2, "Sundance and Berlin", "bengali-detective"], [2, "Grierson, Best Documentary", "bengali-detective"], [1, "Skylightit.com founded", null, 2010], [1, "G20 Cannes: producer, Emerging Markets", null, 2011],[2, "Skylight on BBC Click", null, 2011]] },
    { id: "2012", from: 2012, to: 2015, head: "An Olympic year, and our own films",
      text: "Diversity in Motion for the London 2012 Olympics. Editor on Jerry Love for BBC Two. Our own productions: the feature High Stakes and the music film Asakusa Inta. Post-production for Skillset's Film Lab and the London Development Agency. Undercover Doctor: Cure Me, I'm Gay for Channel 4.",
      clips: [[0, "Diversity in Motion", "diversity-in-motion"], [0, "Undercover Doctor, Channel 4", "undercover-doctor-cure-me-im-gay"], [0, "Welcome to London", "welcome-to-london"], [0, "Jerry Love, BBC Two", "jerry-love"], [1, "High Stakes", "high-stakes"], [1, "Asakusa Inta", "asakusa-inta"]] },
    { id: "2016", from: 2016, to: 2019, head: "Witness, HBO Asia and Channel 5",
      text: "China's Fake Boyfriends for Al Jazeera's Witness. The Talwars: Behind Closed Doors for HBO Asia and STAR wins Best Foreign Documentary at the China Academy Awards. Traffic Cops, Secrets of Your Supermarket Shop and The Murder of Charlene Downes for Channel 5.",
      clips: [[0, "China's Fake Boyfriends", "chinas-fake-boyfriends"], [0, "The Talwars", "the-talwars"], [0, "Traffic Cops", "traffic-cops"], [0, "The Murder of Charlene Downes", "murder-of-charlene-downes"], [2, "China Academy Awards", "the-talwars"]] },
    { id: "2020", from: 2020, to: 2022, head: "Streamers and true crime",
      text: "Series editor on Johnny vs Amber for Discovery+, then the Wagatha trial. Criminal Planet for VICE, CANAL+ and Channel 4. Killer at the Crime Scene and Police Night Shift 999 for Channel 5, and a short stint on 22 Kids and Counting.",
      clips: [[0, "Johnny vs Amber", "johnny-vs-amber-s1"], [0, "Criminal Planet", "criminal-planet"], [0, "Killer at the Crime Scene", "killer-at-the-crime-scene"], [0, "Vardy v Rooney", "wagatha-christie"], [0, "Police Night Shift 999", "police-night-shift-999"]] },
    { id: "2023", from: 2023, to: 2026, head: "Netflix, Sky and National Geographic",
      text: "The Russell Murders for Sky Documentaries. Why Trains Crash? for the BBC. Toughest Forces on Earth for Netflix. Engineering Europe and Lost Treasures of the Bible for National Geographic. Geordie Stories for MTV, and Angkor Wat for Al Jazeera.",
      clips: [[0, "The Russell Murders", "russell-murders"], [0, "Why Trains Crash?", "why-trains-crash"], [0, "Toughest Forces on Earth", "toughest-forces-on-earth"], [0, "Engineering Europe", "engineering-europe"], [0, "Geordie Stories", "geordie-stories-nathan-and-dad"], [0, "The Battle for Angkor Wat", "battle-for-angkor-wat"],
        [2, "New York Festivals, Silver", "engineering-europe"], [2, "New York Festivals, Bronze", "why-trains-crash"], [2, "TellyCast, Winner", "geordie-stories-nathan-and-dad"]] }
  ],

  // ---- Festival and award laurels. The same awards are on each credit in data/projects.json "awards" (shown in the
  // credit pop-up): add a new award there too. ------------------------------------------------------------------
  laurels: [
    { top: "Silver, Science and Technology", name: ["New York", "Festivals"], foot: "Engineering Europe" },
    { top: "Winner, Digital Original Format", name: ["TellyCast", "Awards"], foot: "Geordie Stories: Nathan and Dad" },
    { top: "Bronze, Social Issues", name: ["New York", "Festivals"], foot: "Why Trains Crash" },
    { top: "Winner, Best Foreign Documentary", name: ["China Academy", "Awards"], foot: "The Talwars" },
    { top: "Official selection", name: ["Sundance", "Film Festival"], foot: "The Bengali Detective", logo: "sundance-film-festival" },
    { top: "Official selection", name: ["Berlin", "Film Festival"], foot: "The Bengali Detective", logo: "berlinale" },
    { top: "Winner, Best Documentary", name: ["Grierson", "Awards"], foot: "The Bengali Detective", logo: "grierson-awards" },
    { top: "Opus Bonum competition", name: ["Ji.hlava", "Documentary Festival"], foot: "The Bengali Detective" },
    { top: "Official selection", name: ["Transilvania", "Film Festival"], foot: "The Bengali Detective" },
    { top: "Short Film Corner", name: ["Festival", "de Cannes"], foot: "Lingo Bingo", logo: "cannes" },
    { top: "Winner, Prix Coup de Cœur", name: ["Canal+"], foot: "Rosbeef", logo: "canal-plus" }
  ],
  // Shown as the official mark where the file exists in img/logos (see js/logos.js), else the name in type.
  broadcasters: [
    { name: "Netflix", logo: "netflix" }, { name: "Sky Documentaries", logo: "sky-documentaries" }, { name: "BBC", logo: "bbc" }, { name: "HBO", logo: "hbo" },
    { name: "Channel 4", logo: "channel-4" }, { name: "National Geographic", logo: "national-geographic" }, { name: "Discovery+", logo: "discovery" },
    { name: "Al Jazeera", logo: "al-jazeera" }, { name: "Channel 5", logo: "channel-5" }, { name: "ITV", logo: "itv" }, { name: "MTV", logo: "mtv" },
    { name: "CNN", logo: "cnn" }, { name: "VICE", logo: "vice" }, { name: "The Economist Films", logo: "the-economist" }, { name: "PBS", logo: "pbs" }
  ],
  companies: [
    { name: "Optomen", logo: "optomen" }, { name: "Windfall Films", logo: "windfall-films" }, { name: "Fulcrum TV", logo: "fulcrum-tv" },
    { name: "Darlow Smithson", logo: "darlow-smithson" }, { name: "ITN Factual", logo: "itn" }, { name: "Princess Productions", logo: "princess-productions" },
    { name: "Ten Alps", logo: "ten-alps" }, { name: "Disobedient Films", logo: "disobedient-films" }, { name: "Native Voice", logo: "native-voice" },
    { name: "Passionate Productions", logo: "passionate-productions" }
  ],

  // ---- Work page -----------------------------------------------------------------------------
  work: {
    title: "Credits",
    note: "Everything we have cut, finished or made. Choose a credit for the details.",
    search: "Search by title, broadcaster or role",
    empty: "No credit matches that. Clear the search or choose another filter.",
  },

  sheet: { close: "Close", press: "Press", awards: "Awards", roleFor: "for" },

  // ---- Press summaries, by feature id (data/press.json) ----------------------------------------
  press: {
    "dawn-1997": "A full-page profile of Taimur as producer and director of VCD Zabar-dass, from his first music programme in 1994 to a show in the top five of London's Asian ratings.",
    "jo-2006": "Amman's JO Magazine on why the Royal Film Commission brought Taimur to Jordan for Mish Saheb Aflam. WIDEi made the promos, idents, titles and graphics, then ran the post-production.",
    "mr-directors-cut": "A five-page interview from Pakistan, where Taimur was looking for screenwriters for international productions after Rosbeef premiered at Cannes.",
    // Prospect: a summary of the section about Taimur, with the link back (not the article's text)
    "prospect-2009": "Prospect on Geo TV and Pakistan's media revolution. One section tells how Taimur heard Laal play “Main Nay Kaha”, set to Habib Jalib's poem, at a party in London, persuaded the band to make a video and shot it in a few hours outside their tower block. It drew 40,000 views in its first week, Geo played it on its news channel, and it became a song of the protest movement.",
    "frontline-2009": "The Frontline Club in London screens Democracy in Flames, Taimur's documentary on Pakistan's 2008 election.",
    "screen-2011": "Screen's review from Sundance of The Bengali Detective, which credits its editors, Taimur Khan and Tom Hemmings.",
    // Skylight: Taimur's software company. The Guardian piece is his own signed article, not coverage.
    "guardian-2013": "Taimur writes for the Guardian's Small Business Network, as managing director of Skylight Interactive, about the web software Skylight built to run its projects, client reporting and invoicing in one place.",
    "ftadviser-2015": "FT Adviser asks Taimur, as founder of the productivity app Skylight, for his eight steps to managing time in a small business: set routines, delegate, keep email to fixed slots, and stop to review what works."
  },

  // ---- Loglines, by project id. Redrafted from data/projects.json; same facts, one voice. ------
  loglines: {
    "toughest-forces-on-earth": "Three former special-forces operators train with the world's most elite military units. We cut two episodes: Mud and Guts, in Malaysia, and Alpine Assault, in Austria.",
    "russell-murders": "Lin Russell and her daughter Megan were murdered in 1996. Michael Stone was convicted twice, and the case is still argued over.",
    "johnny-vs-amber-s1": "The UK High Court libel case, told through the evidence, personal archive and both legal teams, and what it showed about domestic abuse.",
    "the-talwars": "The Noida double murder. We restructured, re-scored and re-voiced the series for STAR India. Best Foreign Documentary at the 7th China Academy Awards of Documentary Film.",
    "bengali-detective": "Kolkata as seen by Rajesh Ji, a private detective who loves to dance. Sundance and Berlin, then the Grierson Award for Best Documentary.",
    "mexicos-drug-war": "Katya Adler travels into Mexico's cartel war. BBC Worldwide's highest-grossing current affairs film.",
    "wagatha-christie": "How one Instagram post put Rebekah Vardy and Coleen Rooney in the High Court.",
    "engineering-europe": "Europe's great feats of engineering in six countries, and the people who keep them running.",
    "why-trains-crash": "The Odisha train crash killed nearly 300 people. Could it have been prevented, and how safe are railways elsewhere?",
    "criminal-planet": "An access-led series on global crime networks: synthetic drugs from the Golden Triangle, and the red market in human organs.",
    "johnny-vs-amber-s2": "The Virginia libel trial, told through evidence, archive and close analysis.",
    "undercover-doctor-cure-me-im-gay": "Dr Christian Jessen goes undercover to test gay “cures” in the UK and the USA. More than 2 million viewers.",
    "chinas-fake-boyfriends": "Under pressure to marry, 27-year-old Li Chenxi rents a boyfriend to take home to her family. Al Jazeera's most-viewed Witness film.",
    "battle-for-angkor-wat": "Mass evictions around Angkor. Residents blame the Cambodian government; it says UNESCO asked for it. Directed by Callum Macrae.",
    "killer-at-the-crime-scene": "Forensic teams look for the evidence that puts a killer at the scene, including the Kriss Donald and Angelika Kluk cases.",
    "geordie-stories-nathan-and-dad": "Nathan and his father Glen, who has terminal cancer: a close portrait of Black fathers and sons.",
    "mile-high": "Drama series about the cabin crew of the budget airline Fresh!.",
    "jack-osbourne-adrenaline-junkie": "Jack Osbourne takes nine young people through extreme challenges around the world.",
    "wtsf-netflix": "Title and details under NDA.",
    "lost-treasures-of-the-bible": "Archaeologists across the Middle East dig up the cities and civilisations of the Bible.",
    "police-night-shift-999": "Officers hunt a motorcyclist who hit an 11-year-old, and chase a suspect who seems impossibly strong.",
    "murder-of-charlene-downes": "A 14-year-old disappears in 2003. The story takes in grooming, neglect, racism, the far right and police cover-ups.",
    "traffic-cops": "Two episodes of Britain's longest-running police series, filmed in Yorkshire.",
    "farming-the-wild": "Hunter and Michelin-starred chef Mike Robinson crosses UK farmland on a conservation mission, cooking outdoors as he goes.",
    "greatest-80s-90s-pop-videos": "The directors, producers and musicians behind the classic music videos, one year per episode.",
    "22-kids-and-counting": "Stories from the 2024 season with the Radfords, Britain's largest family.",
    "me-and-my-mum": "Celebrities go home to their mothers, who treat them exactly as mothers do.",
    "secrets-of-your-supermarket-shop": "Sian Williams and Stefan Gates show how supermarket food is grown, made and sold.",
    "your-garden-made-perfect": "Visualisation technology lets homeowners see what their garden could become.",
    "forgotten-dead": "The Edhi Foundation works to name Karachi's unidentified dead. Over 500,000 views on YouTube and 2 million on Facebook.",
    "passport-hyderabad": "India's fourth-biggest city and its fast-growing technology industry.",
    "the-gene-code": "Do our genes define us, or can we rise above them?",
    "antipsychotic-drugs-in-children": "Up to 15,000 under-18s were prescribed antipsychotics in one year. The real number may be much higher.",
    "stolen-brides": "Lucy Ash investigates bride kidnapping in Chechnya.",
    "nip-tuck-kabul": "Inside a small cosmetic-surgery clinic in Kabul, and a side of Afghanistan rarely shown.",
    "charlotte-church-teen-angel": "Charlotte Church goes from “voice of an angel” to rock singer.",
    "myths-magic-and-monsters": "Dr Lawrence Blair goes back to Indonesia for its mythology, religion and strange creatures.",
    "wild-table-canada": "The Canadian landscape and the food it provides.",
    "valentine-warner-eats-scandinavia": "Chef Valentine Warner travels through Sweden, Norway and Denmark in all four seasons.",
    "diversity-in-motion": "Teenagers from the five host boroughs, for the Olympics campaign on TV, big screens and online.",
    "seconds-from-disaster-chernobyl": "A routine test and one human error send a Ukrainian reactor into meltdown.",
    "seconds-from-disaster-guadalajara": "The sewer explosions that tore through Guadalajara in 1992.",
    "worlds-biggest-airplane-a380": "Airbus races to build and fly its biggest plane, filmed with rare access.",
    "ark-revealed": "The science and the secrets behind the Ark of the Covenant.",
    "iraq-britain-timeline": "Britain's involvement in Iraq since the First World War. Directed by Tony Campion.",
    "in-the-firing-line": "The Basque politician Borja Semper and his bodyguards, working under threat from ETA. Directed by Bruce Burgess.",
    "shroud-of-turin": "The Shroud through history, with large-scale animation and access to the Shroud itself.",
    "hood-and-bismarck": "The expedition to find two famous Second World War warships, and the mystery of how they sank.",
    "maggie-and-i": "Lives shaped by Thatcher: a fan, the man who beheaded her statue, and a mining family. Directed by David Modell.",
    "greatest-tombs-and-mummies": "Egypt's treasures and new discoveries, set against the old theories.",
    "www-porn": "Observational series on the lives of porn performers in Los Angeles and the UK.",
    "the-giants": "Japan's technology giants and what they plan next. Directed by Johnny Ffinch.",
    "quest-for-gold-egypt": "Gold in Egypt, ancient and modern, with drama reconstruction and Dr Zahi Hawass.",
    "jhpiego": "One woman in rural Rajasthan sets out to make childbirth safer. Directed by Katharine Round.",
    "iceland-ponies": "The lives of wild horses in the Arctic.",
    "democracy-in-flames": "Pakistan's democracy seen from the ground, following a fiery socialist PhD student from London to Lahore.",
    "can-dogs-smell-cancer": "Can dogs diagnose cancer? A scientific test, with the results of a new study.",
    "prince-naseem-guide-to-islam": "What does it mean to be a Muslim in Britain today?",
    "rosbeef": "David Ginola plays a mysterious village butcher. Premiered during Cannes 2004 and won the Prix Coup de Cœur Canal+ at the Dijon International Festival of Film and Gastronomy.",
    "swinging-with-finkles": "The Finkels decide to experiment, and it goes wrong. Directed by Jonathan Newman.",
    "tina-goes-to-town": "A short film starring Brian Cox. Directed by Nicole Cox.",
    "midnight": "A Samaritan with a warped idea of euthanasia helps callers end their lives. Directed by John Walwin.",
    "king-size": "One mad night in the life of a London clubber. Nominated for the 4x4 award. Directed by Matt Harlock.",
    "high-stakes": "Dusk Till Dawn meets Zulu: a gritty vampire thriller full of twists.",
    "jerry-love": "War, love and loss in the Channel Islands under German occupation.",
    "lingo-bingo": "A search for happiness, told in a language that does not exist. Directed by Dita Peskova. Cannes Short Film Corner 2009.",
    "the-who-royal-albert-hall": "Behind the scenes as The Who return, with Bryan Adams, Paul Weller, Eddie Vedder and Nigel Kennedy. Directed by Rupert Style.",
    "boyzone-live": "Boyzone's comeback concert at the Manchester Arena. Directed by Hamish Hamilton.",
    "fuji-rock-festival-2002": "Backstage at Fuji Rock with Red Hot Chili Peppers, George Clinton, DJ Shadow, the Chemical Brothers and Joe Strummer.",
    "asakusa-inta": "A Japanese band's UK tour, filmed as a videomentary.",
    "simply-red-tour": "Behind the scenes of the band's South American tour.",
    "bisshi-take-off": "Music video. Directed by Matthew Glamorre.",
    "dj-marky-i-like-it": "Music video. Directed by Kola.",
    "thee-michelle-gun-elephant": "Music video for the Japanese rock band. Directed by Jason Mayall.",
    "bbc-one-show-films": "Three short films: Womb with a View, House of Glass and Ice Cream.",
    "discovery-documentaries-spots": "Sponsorship idents for Discovery Documentaries.",
    "muzono-golf": "An online commercial for the golf brand, shot on Phantom.",
    "zahia-dehar-bionic": "A sex doll who starts to act of her own free will.",
    "power-bbc": "Three short films: anti-war, pro-war and civil liberties.",
    "gillette-arctic-ice": "Promos for the FIFA World Cup campaign.",
    "road-to-davos": "More than 50 seconds of animated opening for the World Economic Forum, made with Blueberry Creatives.",
    "snare-campaign": "A campaign on the harm snares do to pets and endangered species in UK forests.",
    "mish-saheb-aflam": "A pioneering series that gave new Jordanian filmmakers somewhere to show their work.",
    "just-add-moves": "A reality programme for Nike's Take Sport Add Music campaign.",
    "design-360": "How design gets made, what it means and what it earns, across Europe and beyond.",
    "business-traveller": "Airlines, lounges, frequent-flyer schemes, hotels and life on the road.",
    "word-on-the-street": "London premieres, fashion and red carpets, with Kate Winslet, Emma Thompson, Adrien Brody and Bollywood stars.",
    "cnn-magazine-shows": "Fashion (Prada, D&G, Versace), architecture, cinematography and design.",
    "bbc-lifeline": "Charity appeal films, made as short documentaries.",
    "now-com": "Films, nature, art and music for one of the first online TV channels.",
    "twi-festivals": "Exclusive coverage of the Sundance, LA, BBC and British Asian film festivals.",
    "zee-ptv-indus": "Music, drama and general programming across Asia and London.",
    "party-guru": "Behind the scenes of society parties with the planner Liz Brewer.",
    "king-of-diamonds": "Laurence Graff and his passion for the world's rarest and most famous diamonds.",
    "playing-dead": "A girl learns the truth about her adoption. Post-production by WIDEi for a screening at the Curzon Soho. Directed by Pratibha Parmar.",
    "tim-macmillan-time-slice": "Time-slice sequences built with Tim Macmillan, who invented the multi-camera effect better known as bullet time.",
    "imelda-may-julien-temple": "Julien Temple's Imelda May videos, post-production at WIDEi after his Dr Feelgood documentary.",
    "welcome-to-london": "Post-production on the London Development Agency's corporate film.",
    "antigua-sailing": "Post-production for CNBC. Directed by Mike Gribin.",
    "war-movie": "Second World War archive recut as a doomed act of destructive creation. Directed by Nic Barclay.",
    "birds-at-sea": "Birds in constant motion over and under water, across a bank of monitors.",
    "world-view": "Twenty-four hours in eight world cities, compressed into one.",
    "kiss-my-newman": "A KISS tribute band puts on its make-up in one real-time take. By Iain Forsyth and Jane Pollard, for Jarvis Cocker's Meltdown."
  }
};

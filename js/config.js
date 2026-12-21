// AidanBelasco.com settings. Change things here, not in the pages.
window.AB = {
  // Where the Shopify store lives.
  shopBase: "https://shop.aidanbelasco.com",

  // Aidan's Google Calendar booking page (the free 15-minute call). Paste the
  // booking page's link between the quotes. Left empty, the Book buttons stay
  // hidden and "Call or text" becomes the main button.
  bookingUrl: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ22ei8RxogqGwCcNokW7DBCYhyEQCu_oh_98gPSgNzbvuU-P2mfeHN0Cjm08T75Q6_7T6zEhLBm?gv=true",

  // Shown on the Book page for calls and texts. Digits only.
  phone: "2015613516",

  youtube: "https://www.youtube.com/@AidanBelasco",
  instagram: "https://www.instagram.com/aidanbelasco.fitness/",

  // Short films shown at the top of the Watch page. Leave empty and the section stays hidden.
  // id = the part after "watch?v=" (or after youtu.be/) in the film's YouTube link.
  films: [
    // { id: "XXXXXXXXXXX", title: "Film title" }
  ],

  // Featured work at the bottom of the Book page (YouTube videos, played on the page).
  // Leave empty and the section stays hidden. id = the part after "watch?v=" in the YouTube link.
  // Optional write-up: tag = short label above the title, about = paragraphs under it.
  // A video with no "about" shows only its title and YouTube link.
  work: [
    { id: "iXPzuplAdDk", title: "Quinceañera preview", tag: "Event film",
      about: [
        "This is just the preview. What it doesn't show is the full film.",
        "I turned this night into a movie, one the family can put on years from now and feel exactly what they felt in that room. I filmed it like a documentary, so they're not just in the video. They're inside the story.",
        "The work started long before the party. Lots of prep, time and effort went into building a time capsule of one day, something they'll want to keep forever."
      ] },
    { id: "DSoCyUmuM4I", title: "What's Left (short film)" }
  ],

  // The Watch page videos come from js/videos.js, which tools/update_videos.py
  // rewrites with the channel's 10 newest long-form videos.
  // Pulled from Shopify on 2026-11-16. Rebuild when prices or products change.
  products: [
    { line: "Chase Your Dreams", name: "Hoodie", handle: "chase-your-dreams-hoodie", from: 50, img: "cyd-hoodie", opts: "4 colors · S–3XL" },
    { line: "Chase Your Dreams", name: "Tee",    handle: "chase-your-dreams-tee",    from: 38, img: "cyd-tee",    opts: "4 colors · XS–3XL" },
    { line: "Chase Your Dreams", name: "Beanie", handle: "chase-your-dreams-beanie", from: 25, img: "cyd-beanie", opts: "Black · one size", flat: true },
    { line: "Against All Odds",  name: "Hoodie", handle: "against-all-odds-hoodie",  from: 50, img: "aao-hoodie", opts: "4 colors · S–3XL" },
    { line: "Against All Odds",  name: "Tee",    handle: "against-all-odds-tee",     from: 38, img: "aao-tee",    opts: "4 colors · XS–3XL" },
    { line: "Against All Odds",  name: "Beanie", handle: "against-all-odds-beanie",  from: 25, img: "aao-beanie", opts: "Black · one size", flat: true }
  ]
};

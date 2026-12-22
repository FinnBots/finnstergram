/* finnstergram.com/play — the address the FinnBots home-screen icon used to open. It now goes to the HOME PAGE.
   Founder, 22 Dec 2026: "When I open it it goes to a game not the website Home Screen it feels buggy fix this experience".
   From 5 to 22 Dec the icon opened here and this page threw the player into today's game, on another web address, with no
   way round it. The icon now opens the home page itself (manifest.webmanifest start_url). A phone keeps the address it was
   given when the icon was added, so every icon added before 22 Dec still opens /play/: sending it home repairs those too.
   ?from=site-home is carried into any game opened from there (site.js), so the counter can say who came back by the icon.
   The daily reminder is offered by its own button on the home page. Gate: factory/check-home-icon.js. */
location.replace('/?from=site-home');

/* finnstergram.com/tt — the address our TikTok clips give (Founder 2026-11-24: "Yes to all"). TikTok's in-app browser
   sends no referrer and people TYPE the address, so without this every TikTok visit counted as "direct". This page
   sends the visitor straight into the game from the latest clip, tagged ?from=tt-<game> so the play counter can say
   which clip brought them. /ig and /yt (18 Dec 2026, Founder: "we cannot have a gap In how we track") use this same file
   and are counted as site-ig and site-yt. CLIPS = the TikTok schedule (Gulf times); add a row when a clip is scheduled. Nothing about
   the visitor is read or stored. The list on the page is the fallback if this does not run. */
(function () {
  'use strict';
  var CLIPS = [                                   // [goes live, Gulf time, game sub]
    ['2026-11-24T04:44', 'botword'], ['2026-11-25T19:00', 'sumbot'], ['2026-11-26T19:00', 'globot'], ['2026-11-27T19:00', 'flagbot'], ['2026-12-01T19:00', 'sumbot'],
    ['2026-12-03T12:13', 'botman'],  // BRAND clip (Meet Bot 2969): its first game
    ['2026-12-03T19:00', 'sumbot'],
    ['2026-12-06T19:00', 'sortbot'],  // SORTBOT clip (scheduled 20:30 on TikTok 6 Dec)
    ['2026-12-07T19:00', 'botword'],
    ['2026-12-08T19:00', 'hop'],      // BRAND clip (the arcade montage): its first game
    ['2026-12-10T19:00', 'botman'],   // BRAND clip (Meet Glitch): the BOTMAN maze
    ['2026-12-11T19:00', 'pong.finnstergram.com'],  // Bot Pong is back (its address, never the bare word)
    ['2026-12-12T19:00', 'botword'],
    ['2026-12-16T12:00', 'finndots'],  // Finndots launch clip (posted at once 16 Dec, Founder: "Release tik tok straight away")
    ['2026-12-18T19:00', 'finndots'],  // Finndots 2 PLAYERS Christmas clip
    ['2026-12-19T01:00', 'wing'],      // five arcade clips (Founder 19 Dec: "get the arcade games Out"): a second slot, 22:00 Gulf
    ['2026-12-19T19:00', 'mrsbot'],    // BRAND clip (Meet Gremlin): the MRS BOT scene
    ['2026-12-19T22:00', 'wing'],
    ['2026-12-20T13:00', 'golfbot'],   // GOLFBOT launch clip, midday (19:00 and 22:00 were taken)
    ['2026-12-20T19:00', 'sortbot'], ['2026-12-20T22:00', 'botman'], ['2026-12-21T19:00', 'botword'], ['2026-12-21T22:00', 'run'],
    ['2026-12-22T12:00', 'betweenbot'],   // BETWEENBOT launch clip, midday (19:00 and 22:00 were taken)
    ['2026-12-22T19:00', '/parents/colouring/'],  // BRAND clip: the free robot pages, so it opens the pages, not a game
    ['2026-12-22T22:00', 'bubblebot'],
    ['2026-12-23T14:00', 'golfbot'],   // BRAND clip: can you beat Glitch? (posted at once 23 Dec, Founder: "start the Beat Glitch posts and clip now")
    ['2026-12-23T19:00', 'finndots'], ['2026-12-23T22:00', 'botburner'],
    ['2026-12-24T00:05', '/meet-the-robots/'],  // BRAND clip: made by a dad and his daughter (posted at once 23 Dec evening UK)
    ['2026-12-24T14:00', '/parents/colouring/'],  // BRAND clip: who's hiding here? (10:00 UK)
    ['2026-12-24T19:00', 'rarebot'], ['2026-12-24T20:00', '/meet-the-robots/'], ['2026-12-24T22:00', 'hop'],
    ['2026-12-25T19:00', 'hop'],       // BRAND clip (Christmas arcade): its first game
    ['2026-12-25T22:00', 'jump'],
    ['2026-12-25T22:50', 'finndots'],  // BRAND clip: Bot 2969 learns one Korean sentence (posted at once 25 Dec evening UK)
    ['2026-12-26T19:00', 'golfbot'],   // BRAND clip: who is Glitch?
    ['2026-12-27T19:00', '/meet-the-robots/'],   // BRAND clip: my jobs so far
    ['2026-12-28T19:00', '/robot/'],             // BRAND clip: build your own robot
    ['2026-12-28T22:00', 'jambot'],              // from here every game gets its own clip, in night mode (Founder 28 Dec: "make videos for any game that are missing"); 19:00 stays the BRAND clip
    ['2026-12-29T15:00', 'sudobot'], ['2026-12-29T19:00', '/comic/'], ['2026-12-29T22:00', 'minebot'],
    ['2026-12-30T15:00', 'pixbot'], ['2026-12-30T17:00', '/robot/'], ['2026-12-30T19:00', '/meet-the-robots/'], ['2026-12-30T22:00', 'stack'],
    ['2026-12-31T15:00', 'loopbot'], ['2026-12-31T17:00', '/meet-the-robots/'], ['2026-12-31T19:00', '/new-years-eve-games/'], ['2026-12-31T22:00', 'mrsbot'],
    ['2027-01-01T04:00', 'golfbot'], ['2027-01-01T15:00', 'flipbot'], ['2027-01-01T17:00', '/robot/'], ['2027-01-01T19:00', 'golfbot'], ['2027-01-01T22:00', 'push'],
    ['2027-01-02T15:00', 'scrambot'], ['2027-01-02T17:00', '/meet-the-robots/'], ['2027-01-02T19:00', 'golfbot'], ['2027-01-02T22:00', 'hoverbot'],
    ['2027-01-03T13:00', 'tonbot'], ['2027-01-03T15:00', 'smash'], ['2027-01-03T17:00', '/robot/'], ['2027-01-03T19:00', 'codebot'], ['2027-01-03T22:00', 'botbert'],
    ['2027-01-04T15:00', 'connectbot'], ['2027-01-04T17:00', '/robot/'], ['2027-01-04T19:00', 'linkbot'], ['2027-01-04T22:00', 'spark'],
    ['2027-01-05T15:00', 'shakebot'], ['2027-01-05T19:00', 'rivetbot'], ['2027-01-05T22:00', 'dig'],
    ['2027-01-06T15:00', 'whenbot'], ['2027-01-06T19:00', 'burrobot'], ['2027-01-06T22:00', 'tonbot'], ['2027-01-07T15:00', 'groupbot'], ['2027-01-07T19:00', 'whobot'], ['2027-01-07T22:00', 'lampbot'], ['2027-01-08T15:00', 'chainbot'], ['2027-01-08T15:00', 'chainbot'],
    ['2027-01-06T15:00', 'whenbot'], ['2027-01-06T19:00', 'burrobot'], ['2027-01-06T22:00', 'tonbot'], ['2027-01-07T15:00', 'groupbot'], ['2027-01-07T19:00', 'whobot'], ['2027-01-07T22:00', 'lampbot'], ['2027-01-08T15:00', 'chainbot'], ['2027-01-08T19:00', 'mrbot']
  ];
  var today = new Date(Date.now() + 4 * 3600e3).toISOString().slice(0, 16);   // Gulf time, like the post times
  var pick = CLIPS[0][1];
  for (var i = 0; i < CLIPS.length; i++) if (CLIPS[i][0] <= today) pick = CLIPS[i][1];
  pick = pick.replace(/\.finnstergram\.com$/, '');
  var page = pick.charAt(0) === '/';              // a page of this site instead of a game; site.js carries the tag into the games
  var url = (page ? pick : 'https://' + pick + '.finnstergram.com/') + '?from=' + ({ ig: 'site-ig', yt: 'site-yt' }[location.pathname.split('/')[1]] || 'tt-' + (page ? 'pages' : pick));
  try { location.replace(url); } catch (e) { var s = document.getElementById('tt-state'); if (s) s.textContent = 'Pick a game below.'; }
})();

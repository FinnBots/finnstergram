/* robot.js: "Make your own robot" on /robot/. Every part is drawn on Bot 2969's own 64 x 64 dots.
   The name stays on this device. A shared link carries part numbers only, after the #, so it is never sent to a server. */
(function () {
  var root = document.querySelector('[data-robot]'); if (!root) return;
  var N = 70, OX = 3, OY = 6, G = '................................................................|................................................................|................................................................|...................#aab#...........baa#.........................|...................aaabc#.........#baaa#........................|...................aabbbd#.......#dbbaa#........................|...................bcccbe#.......#ecccb#........................|...................#ccfeed#.....#defcc#.........................|....................###dee#.....#ee###..........................|.......................#eee....#eee.............................|........................#ee....#ee#.............................|............#jkkkkkkjlmmmmmmmmmmmmmmmmmmmmm#....................|............#kmkkkkmklmmmmmmmmmmmmmmmmmmmmm#....................|............#kkkkkkkklmmm####mmmmmmm#####mm#....................|............#kkkkkkkklmm#gg#h#mmmmm#ggh###m#....................|............#kjjjjkkklm#eeh#i##mmmmeeh######....................|............#jmmmmjkkl#eeh##i###mm#eh####h##....................|...........#meeekllkkl#eeh##nhh#mm#e####i###....................|...........meeeeekljkl#ee#hn####mm#e##hi####....................|..........#eeemmmkjjklm#ggh##h#mmmmgg#i##h##....................|..........#eeemmkkjjklmm#oo#h#mmmmm#ooh#h#m#....................|..........#eeemmkkjjklmmm####mmmmmmm#####mm#....................|..........#eeemmmkjjklmmmmmmmmmmmmmmmmmmmmm#....................|..........#eeeemmejuklmmmmmmmmmmmmmmmmmmmmm#....................|...........meeeeejmuklmm#gkeeegeeeegeeekg#m#....................|...........#meeejkkkklm#ggkeeegeeeegeeekgg##....................|............#jkkkkukklm#ggkeeegeeeegeeekgg##....................|............#kkkkkkkklm#ggkeeegeeeegeeekgg##....................|............#kkkkkkkklm#ggkeeegeeeegeeekgg##....................|............#kkkkkkkklmm#gkeeegeeeegeeekg#m#....................|............#kmkkkkmklmmmmmmmmmmmmmmmmmmmmm#....................|............#jkkkkkkjlmmmmmmmmmmmmmmmmmmmmm#....................|............################################....................|....................#######uuuuuuuu#............................|....................#uuuuuujjjjkkmk#............................|..........#mmmmmkku##uuuuuujjjjkkmk##########...................|.........#kjjjjjjjjmkmmmmmmmmmmmmmmmmmmmmmmk#...................|.......###uuuuuujjjlmmmlmmmmmmlmmmlmmlmmmlmm##..................|......#llllmmmmmujjlmmmmmmmmmmmmmmmmmmmmmmmm#p#.................|.....#llllljllllluklmmmmmmmmmmmmmmmmmmmmmmmm#p#.................|....#llllllljkkkkkjlmmmmmmm###mmmmm#####m##m#p#.................|....#llk##kllkmmmmjlmmmmmmmqrs#mmmmttvww#ww##p#.................|....#ll####llklllljlmmmmmm#xsss#mm#yzwwwwwww#p#.................|....#ll##jjllkmmmmjlmmmmmmmqrs#mm#wzwwwwwwwww#A#................|....#ll#jjjlljmmmmjlmmmmmmm###mmm#tvwwwwwwwww#A#................|....#llkjjklljkmmk#lmmm###mmmmmmmm#tvwwwwwww#BB#................|....#lllllllkjjjjj#lmm#tvw#mmmmmmmmttvwwwww##pAA#...............|.....#lllllkjjjjj#jlm#tzwwwmmmmmmmm#ttvwwwwm#AAA#...............|......#lllljjjjj#jklm#tzwwwmmmmmmmmm#yyvww#m#AAA#...............|.......#########jkklmm#tvw#mmmmmmmmmm#yyv#mm#pAAp#..............|........#pAApppujkklmmm###mmmmmmmmmmmm###mmm#BBpp#..............|........#eeeeAAujkklmmmmmmmmmmmmmmmmmmmmmmmm#Aeeee#.#jmmmkmk#...|........#eeeeAAujkklmmmmmmmmmmmmmmmmmmmmmmmm#AeeeeA#jlkkklmm#...|........#AeeeAAujkklmmmmmmmmmmmmmmmmmmmmmmmm#AeeeAejlkkkjlmm#...|.........#pAABpujkklmmmmkujjkmmmmmmmkujjjkmm#Aeepeemkkkkjkmk#...|........#eeeeAAjjkklmkmkumeljkmmmmkkumelljkm#pApeeekkkkk#####...|........#eeeeAAjjkklmmmumellljmmmmmumelllljm#BBeeeekkkk#........|........#AeeeAAjjkklmmmumellljmmmmmumelllljm##peeeekkkkj#####...|.........#pAABpjjkklmmmumellljmmmmmumelllljm#.#AeeAkkkkkjkmk#...|........#eeeeAAjjkklmmmmkujjkmmmmmmmkujjjkmm#....###jkkkklmm#...|........#AeeeAAjjkklmmmmmmmmmmmmmmmmmmmmmmmm#.......#jkkjkmk#...|.........#pAABpjjkklmmmmmmmmmmmmmmmmmmmmmmmm#........########...|........#eeeeAAjjkklmmmlmmmmmmlmmmlmmlmmmlmm#...................|........#eeeeAAujkkmkmmmmmmmmmmmmmmmmmmmmmmk#...................'.split('|'), PAL = {'a': '#ffcbab', 'b': '#e17dff', 'c': '#9030f3', 'd': '#b0bdf6', 'e': '#fdffff', 'f': '#5711b0', 'g': '#ccccfa', 'h': '#23235f', 'i': '#3c3cbd', 'n': '#7878f4', 'o': '#8f8ee0', 'p': '#7f708a', 'q': '#1540d9', 'r': '#01c7fb', 's': '#0188fb', 't': '#85092d', 'v': '#fe7802', 'w': '#fe0202', 'x': '#01fbf1', 'y': '#470830', 'z': '#fedd02', 'A': '#9babb2', 'B': '#694f62'};
  var K = '#060408', W = '#fdffff', S = '#9babb2', I = '#12162e', R = '#fe2a22', Y = '#fedd42', O = '#fe8a12', B = '#1f9bf5', C = '#8df5ff', P = '#ff5fb0', T = '#2fd3a6', D = '#a5142a';
  /* middle, light, dark, darker, darkest */
  var COL = [['Bot 2969 blue', '#71c9e1 #ccfffa #3d83c3 #324c9e #2c1e60'], ['Orange', '#f08a3c #ffd9a8 #b9561f #82381a #451a10'], ['Purple', '#b670e0 #f0ceff #7d3abc #56248e #2c1060'], ['Red', '#e64a3e #ffb39c #a5242e #731629 #3a0a1c'],
    ['Green', '#52bb5e #c2f7b0 #267d40 #175633 #0a2c20'], ['Yellow', '#f8c840 #fff4ac #cb8c1e #915814 #4a2a0c'], ['Pink', '#ff8fc8 #ffe0f0 #d9559a #a03574 #521a44'], ['Silver', '#b9c4d0 #f4f9ff #7f8da0 #56627a #2a3146']]
    .map(function (c) { return { n: c[0], r: c[1].split(' ') }; });
  var BACK = [['Sky blue', '#8fb7ff'], ['Mint', '#a5f5d0'], ['Peach', '#ffd27a'], ['Lime', '#c4f27a'], ['Bubblegum', '#ffa9e4'], ['Lilac', '#c9b4ff'], ['Cream', '#fdf1e2'], ['Night', '#2a2350']].map(function (b) { return { n: b[0], c: b[1] }; });
  function Pic() { this.a = new Array(N * N); }
  Pic.prototype = {
    p: function (x, y, c) { x = Math.round(x) + OX; y = Math.round(y) + OY; if (x >= 0 && y >= 0 && x < N && y < N) this.a[y * N + x] = c; },
    box: function (x0, y0, x1, y1, c) { for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) this.p(x, y, c); },
    disc: function (cx, cy, r, c) { for (var y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (var x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) if ((x - cx) * (x - cx) + (y - cy) * (y - cy) <= r * r + r * .8) this.p(x, y, c); },
    frame: function (x0, y0, x1, y1, c) { this.box(x0, y0, x1, y1, K); this.box(x0 + 1, y0 + 1, x1 - 1, y1 - 1, c); var m = this.r[0]; this.p(x0, y0, m); this.p(x1, y0, m); this.p(x0, y1, m); this.p(x1, y1, m); },
    art: function (x, y, rows, pal) { for (var j = 0; j < rows.length; j++) for (var i = 0; i < rows[j].length; i++) if (rows[j][i] !== '.') this.p(x + i, y + j, pal[rows[j][i]]); },
    was: function (x0, y0, x1, y1) { for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) this.p(x, y, this.dot((G[y] || '')[x] || '.')); },
    dot: function (ch) { var i = 'mlkju'.indexOf(ch); return ch === '.' ? this.bg : ch === '#' ? K : i < 0 ? PAL[ch] : this.r[i]; }
  };
  var TOP = [
    ['Pink bulbs', function (b) { b.box(12, 10, 43, 10, b.bg); b.was(15, 0, 41, 10); }],
    ['One red light', function (b) { b.box(25, 8, 31, 9, K); b.box(26, 9, 30, 9, S); b.box(27, 5, 29, 8, K); b.box(28, 5, 28, 8, W); b.disc(28, 3, 2.4, K); b.disc(28, 3, 1.6, R); b.p(27, 2, '#ffb3a6'); }],
    ['Propeller cap', function (b) { b.box(18, 7, 38, 9, K); b.box(20, 5, 36, 6, K); b.box(19, 8, 37, 9, R); b.box(21, 6, 35, 7, R); b.box(24, 6, 27, 9, Y); b.box(28, 6, 31, 9, B); b.box(32, 6, 34, 9, T); b.box(28, 2, 28, 5, K); b.box(17, 1, 27, 3, K); b.box(29, 1, 39, 3, K); b.box(18, 2, 26, 2, Y); b.box(30, 2, 38, 2, Y); b.p(28, 1, R); }],
    ['Paper crown', function (b) { b.art(17, 1, ['..#.....#.....#.....#..', '.#o#...#o#...#o#...#o#.', '.#o#...#o#...#o#...#o#.', '#ooo#.#ooo#.#ooo#.#ooo#', '#oooo#ooooo#ooooo#oooo#', '#ooooooooooooooooooooo#', '#yoooyoooyoooyoooyoooy#', '#ddddddddddddddddddddd#', '#######################'], { '#': K, o: '#ff7a3c', y: Y, d: '#c8451c' }); }],
    ['Bobble hat', function (b) { b.disc(28, -2, 2.8, K); b.disc(28, -2, 2, W); b.p(27, -1, S); b.box(23, 0, 33, 1, K); b.box(20, 1, 36, 3, K); b.box(18, 3, 38, 7, K); b.box(23, 1, 33, 7, T); b.box(20, 3, 36, 7, T); b.box(19, 4, 37, 7, T); for (var x = 19; x < 37; x += 4) { b.box(x, 5, x + 1, 5, W); b.box(x + 2, 4, x + 3, 4, W); } b.box(15, 7, 41, 11, K); b.box(16, 8, 40, 10, R); for (x = 17; x < 41; x += 3) b.box(x, 8, x, 10, D); }],
    ['Top hat', function (b) { b.box(20, -4, 37, 9, K); b.box(21, -3, 36, 8, '#3a3f63'); b.box(22, -3, 23, 5, '#6c74a6'); b.box(21, 6, 36, 7, R); b.box(14, 8, 43, 11, K); b.box(15, 9, 42, 10, '#3a3f63'); b.box(16, 9, 41, 9, '#6c74a6'); }],
    ['Little plant', function (b) { b.box(27, 4, 29, 10, K); b.box(28, 4, 28, 9, '#3fa54c'); b.art(17, 0, ['...####....', '.##gggg##..', '#ggllggggg#', '#gglllgggg#', '.##ggglllg#', '...######..'], { '#': K, g: '#52bb5e', l: '#c2f7b0' }); b.art(29, 1, ['....####..', '..##gggg#.', '.#ggllggg#', '#gglllggg#', '#lllggg##.', '.######...'], { '#': K, g: '#52bb5e', l: '#c2f7b0' }); b.box(23, 8, 33, 10, K); b.box(24, 9, 32, 10, '#8a4b2a'); }],
    ['Radar dish', function (b) { b.box(23, 8, 33, 10, K); b.box(24, 9, 32, 10, S); b.box(27, 3, 29, 8, K); b.box(28, 4, 28, 8, S); b.art(17, -4, ['##...................##', '#w##...............##s#', '#www###....r....###sss#', '.#wwwww####k####sssss#.', '..##wwwwwwwwsssssss##..', '....###wwwwwssss###....', '.......#########.......'], { '#': K, w: W, s: S, r: R, k: K }); b.disc(28, -3, 1.2, K); b.disc(28, -3, .6, R); }]
  ];
  function pair(b, f) { f(27, 0); f(38, 1); }
  var EYES = [
    ['Big and shiny', function (b) { b.was(22, 12, 43, 22); }],
    ['Sleepy', function (b) { pair(b, function (x) { b.disc(x, 17, 4, K); b.disc(x, 17, 3, W); b.box(x - 1, 18, x + 1, 20, I); b.box(x - 4, 13, x + 4, 16, b.r[2]); b.box(x - 4, 17, x + 4, 17, K); b.box(x - 4, 13, x - 4, 14, b.r[0]); b.box(x + 4, 13, x + 4, 14, b.r[0]); b.box(x - 2, 12, x + 2, 12, K); }); }],
    ['Red visor', function (b) { b.box(22, 13, 43, 21, K); b.box(23, 14, 42, 20, '#4a0f1c'); b.box(23, 16, 42, 18, R); b.box(24, 17, 41, 17, '#ff9a86'); b.box(30, 16, 34, 18, W); b.box(23, 14, 42, 14, '#7a2030'); }],
    ['Stars', function (b) { pair(b, function (x) { b.art(x - 5, 12, ['....###....', '....#y#....', '#####y#####', '#yyywwyyyy#', '.#yywyyyo#.', '..#yyyyo#..', '..#yyyyo#..', '.#yyo#oyy#.', '.#o##.##o#.', '.##.....##.'], { '#': K, y: Y, w: W, o: O }); }); }],
    ['One big eye', function (b) { b.disc(32.5, 17, 5.6, K); b.disc(32.5, 17, 4.6, W); b.disc(32.5, 17, 2.8, T); b.disc(32.5, 17, 1.5, I); b.box(30, 14, 31, 15, W); }],
    ['Hearts', function (b) { pair(b, function (x) { b.art(x - 4, 13, ['.###.###.', '#rrr#rrr#', '#rwrrrrr#', '#rrrrrrd#', '.#rrrrd#.', '..#rrd#..', '...#d#...', '....#....'], { '#': K, r: R, w: W, d: D }); }); }],
    ['Green lights', function (b) { pair(b, function (x) { b.box(x - 4, 13, x + 4, 21, K); b.box(x - 3, 14, x + 3, 20, '#0f3a26'); b.box(x - 2, 15, x + 2, 19, '#3be06a'); b.box(x - 2, 15, x, 16, '#d5ffd0'); }); }],
    ['Round glasses', function (b) { b.box(22, 16, 43, 16, K); pair(b, function (x) { b.disc(x, 17, 4.6, K); b.disc(x, 17, 3.6, W); b.box(x, 16, x + 1, 18, I); b.p(x - 2, 15, C); b.p(x - 2, 16, C); b.p(x - 1, 15, C); }); }]
  ];
  var MOUTH = [
    ['Big teeth', function (b) { b.was(22, 23, 43, 30); }],
    ['Smile', function (b) { b.art(24, 24, ['##..............##', '.##............##.', '..##..........##..', '...############...', '.....########.....'], { '#': K }); }],
    ['Wobbly', function (b) { b.art(24, 24, ['..##....##....##..', '.####..####..####.', '##..####..####..##', '#....##....##....#'], { '#': K }); }],
    ['Tongue out', function (b) { b.box(24, 24, 41, 25, K); b.box(32, 26, 39, 30, K); b.box(33, 25, 38, 29, P); b.box(33, 25, 34, 28, '#ffa9d6'); b.box(36, 25, 36, 27, '#c93a86'); }],
    ['Speaker', function (b) { b.frame(24, 23, 41, 30, I); for (var y = 25; y < 30; y += 2) for (var x = 26; x < 41; x += 2) b.p(x, y, S); }],
    ['Ooh!', function (b) { b.disc(32.5, 26.5, 3.6, K); b.disc(32.5, 27, 2.2, D); b.box(32, 28, 33, 29, P); }],
    ['Moustache', function (b) { b.art(23, 23, ['.....####..####.....', '...##############...', '#.################.#', '##################.#', '.#######....#######.', '...###........###...'], { '#': '#3a1c10' }); b.box(29, 29, 36, 29, K); }],
    ['One tooth', function (b) { b.art(24, 23, ['##..............##', '##################', '.#rrrr#www#rrrrr#.', '..#rrr#www#rrrr#..', '...###########....', '.....######.......'], { '#': K, r: D, w: W }); }]
  ];
  var CHEST = [
    ['Heart and dials', function (b) { b.was(21, 39, 48, 50); }],
    ['Steam gauge', function (b) { b.disc(32, 45, 6, K); b.disc(32, 45, 5, W); b.box(28, 42, 29, 43, T); b.box(31, 41, 33, 41, Y); b.box(35, 42, 36, 43, R); b.p(32, 45, K); b.p(33, 44, R); b.p(34, 43, R); b.p(31, 46, R); b.box(30, 48, 34, 48, S); }],
    ['Gold star', function (b) { b.art(26, 39, ['......#......', '.....#y#.....', '.....#y#.....', '#####yyy#####', '#yywwyyyyyyy#', '.#yywyyyyyo#.', '..#yyyyyyo#..', '..#yyyyyyo#..', '.#yyyyoyyyo#.', '.#yyo###oyo#.', '#yo#.....#oy#', '###.......###'], { '#': K, y: Y, w: W, o: O }); }],
    ['Lightning', function (b) { b.art(26, 39, ['......######.', '.....#yyyy#..', '....#yyyy#...', '...#yyyy#....', '..#yyyy####..', '.#yyyyyyyy#..', '.#####yyy#...', '....#yyy#....', '...#yyo#.....', '...#yo#......', '..#yo#.......', '..###........'], { '#': K, y: Y, o: O }); }],
    ['Three buttons', function (b) { [[26, R], [32, Y], [38, B]].forEach(function (q) { b.disc(q[0], 45, 2.6, K); b.disc(q[0], 45, 1.7, q[1]); b.p(q[0] - 1, 44, W); }); b.box(24, 49, 40, 49, b.r[2]); b.box(24, 41, 40, 41, b.r[2]); }],
    ['Fried egg', function (b) { b.art(24, 39, ['....######.......', '..##wwwwww####...', '.#wwwwwwwwwwww#..', '#wwwwwyyyywwwww#.', '#wwwwyyWWyywwwww#', '#wwwwyyWyyywwwww#', '.#wwwyyyyyowwwww#', '.#wwwwyyyowwwws#.', '#wwwwwwwwwwwss#..', '#swwww##wwsss#...', '.#####..#####....'], { '#': K, w: W, W: '#fff6b8', y: '#ffb81c', o: O, s: S }); }],
    ['Loudspeaker', function (b) { b.frame(24, 38, 40, 51, '#3a3f63'); b.disc(32, 46, 4, K); b.disc(32, 46, 3, S); b.disc(32, 46, 1.3, I); b.disc(32, 40.5, 1, K); b.p(32, 40, S); b.p(26, 40, R); b.p(38, 40, T); }],
    ['Rainbow', function (b) { [[8, K], [7, R], [6, O], [5, Y], [4, '#52bb5e'], [3, B], [2, K]].forEach(function (q) { for (var y = -9; y <= 0; y++) for (var x = -10; x <= 10; x++) if (x * x + y * y <= q[0] * q[0] + q[0] * .8) b.p(32 + x, 48 + y, q[1]); }); b.box(31, 47, 33, 48, b.r[0]); b.art(22, 46, ['.####.', '#wwww#', '#wwww#', '.####.'], { '#': K, w: W }); b.art(37, 46, ['.####.', '#wwww#', '#wwww#', '.####.'], { '#': K, w: W }); }]
  ];
  var SET = [
    { k: 'Colour', a: COL, crop: [4, 2, 66] }, { k: 'On top', a: TOP, crop: [13, 0, 36] }, { k: 'Eyes', a: EYES, crop: [23, 11, 25] },
    { k: 'Mouth', a: MOUTH, crop: [23, 15, 25] }, { k: 'Chest', a: CHEST, crop: [21, 38, 28] }, { k: 'Behind', a: BACK, crop: [4, 2, 66] }];
  function build(v) {
    var b = new Pic(), y, x; b.r = COL[v[0]].r; b.bg = BACK[v[5]].c; b.was(0, 0, 63, 63); 
    var m = b.r[0];                                                    /* wipe the face and front, then put the chosen parts on */
    b.box(15, 2, 40, 10, b.bg); b.box(12, 10, 43, 10, K); b.p(12, 11, K); b.box(23, 11, 42, 31, m); b.box(22, 12, 22, 31, b.r[1]);
    if (v[4]) { b.box(21, 39, 42, 50, m); b.box(43, 40, 43, 49, b.r[2]); b.box(44, 35, 44, 61, K); for (y = 42; y < 50; y++) { b.p(45, y, K); b.p(46, y, y > 43 ? S : b.bg); b.p(47, y, y > 45 ? K : b.bg); } }
    CHEST[v[4]][1](b); EYES[v[2]][1](b); MOUTH[v[3]][1](b); TOP[v[1]][1](b);
    return b;
  }
  function paint(b, cv, x0, y0, n) { cv.width = cv.height = n; var g = cv.getContext('2d'); for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) { g.fillStyle = b.a[(y + y0) * N + x + x0] || b.bg; g.fillRect(x, y, 1, 1); } }

  var q = function (s) { return root.querySelector(s); }, big = q('[data-robot-big]'), tabs = q('[data-robot-tabs]'), opts = q('[data-robot-parts]'), name = q('[data-robot-name]'), say = q('[data-robot-say]'), out = q('[data-robot-out]'), tag = q('[data-robot-tag]');
  var v = [0, 0, 0, 0, 0, 0], tab = 0, sent = false;
  function read(s) { var a = String(s || '').split('.').map(Number); return a.length === 6 && a.every(function (n, i) { return n >= 0 && n < SET[i].a.length && n % 1 === 0; }) ? a : null; }
  function keep(k, s) { try { localStorage.setItem(k, s); } catch (e) {} } function had(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  var link = read(location.hash.slice(1)); if (link) { v = link; sent = true; } else { v = read(had('fb-robot')) || v; name.value = (had('fb-robot-name') || '').slice(0, 14); }
  function part(i, n) { var o = SET[i].a[n]; return o.n || o[0]; }
  function show() {
    paint(build(v), big, 0, 0, N); big.setAttribute('aria-label', 'Your robot: ' + SET.map(function (s, i) { return s.k + ', ' + part(i, v[i]); }).join('; '));
    tag.textContent = name.value.trim() || 'Your robot'; out.hidden = true;
  }
  function draw() {
    [].forEach.call(tabs.children, function (b, i) { b.setAttribute('aria-pressed', i === tab); });
    [].forEach.call(opts.children, function (b, i) { var w = v.slice(), c = SET[tab].crop; w[tab] = i; paint(build(w), b.firstChild, c[0], c[1], c[2]); b.lastChild.textContent = part(tab, i); b.setAttribute('aria-pressed', v[tab] === i); });
    show();
  }
  SET.forEach(function (s, i) { var b = document.createElement('button'); b.type = 'button'; b.textContent = s.k; b.onclick = function () { tab = i; draw(); }; tabs.appendChild(b); });
  for (var i = 0; i < 8; i++) (function (i) {
    var b = document.createElement('button'), c = document.createElement('canvas'), t = document.createElement('span'); b.type = 'button'; c.setAttribute('aria-hidden', 'true'); b.appendChild(c); b.appendChild(t);
    b.onclick = function () { v[tab] = i; keep('fb-robot', v.join('.')); if (sent) { sent = false; history.replaceState(null, '', location.pathname + location.search); say.textContent = 'It\u2019s yours now. Keep going.'; } draw(); }; opts.appendChild(b);
  })(i);
  name.addEventListener('input', function () { keep('fb-robot-name', name.value); show(); });
  q('[data-robot-reset]').onclick = function () { v = [0, 0, 0, 0, 0, 0]; name.value = ''; keep('fb-robot', v.join('.')); keep('fb-robot-name', ''); say.textContent = 'Back to Bot 2969.'; draw(); };

  function card() {
    var b = build(v), k = 15, cv = document.createElement('canvas'), g = cv.getContext('2d'), w = 1080, x0 = 15, h = N * k; cv.width = w; cv.height = h + 176;
    g.fillStyle = b.bg; g.fillRect(0, 0, w, h);
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) { g.fillStyle = b.a[y * N + x] || b.bg; g.fillRect(x0 + x * k, y * k, k, k); }
    g.fillStyle = '#2a2230'; g.fillRect(0, h, w, 176); g.fillStyle = '#fff'; g.textBaseline = 'middle';
    var n = name.value.trim() || 'My robot', z = 116; do { g.font = '400 ' + z + 'px "Jersey 15", monospace'; z -= 6; } while (g.measureText(n).width > 540 && z > 40);
    g.fillText(n, 44, h + 90); g.textAlign = 'right'; g.fillStyle = '#ffd79a'; g.font = '400 46px "Jersey 15", monospace'; g.fillText('FinnBots: make yours free', w - 44, h + 62); g.fillStyle = '#fff'; g.fillText('finnstergram.com/robot', w - 44, h + 114);
    return cv;
  }
  function ready(f) { if (document.fonts && document.fonts.load) document.fonts.load('400 46px "Jersey 15"').then(f, f); else f(); }
  function url() { return location.origin + '/robot/#' + v.join('.'); }
  function file() { return ((name.value.trim() || 'my robot').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'robot') + '.png'; }
  q('[data-robot-save]').onclick = function () { ready(function () {
    var cv = card(), img = out.querySelector('img'); img.src = cv.toDataURL('image/png'); out.hidden = false;
    var a = document.createElement('a'); a.href = img.src; a.download = file(); document.body.appendChild(a); a.click(); a.remove();
    say.textContent = 'Saved. If you can\u2019t find it, press and hold the picture below.';
  }); };
  var share = q('[data-robot-share]'), made = null;
  share.onclick = function () { ready(function () {
    var text = 'I made a robot. Can you make a better one?', u = url();
    card().toBlob(function (bl) {
      var f = null; try { f = new File([bl], file(), { type: 'image/png' }); } catch (e) {}
      if (navigator.share && matchMedia('(pointer: coarse)').matches) {
        var d = { text: text + ' ' + u }; if (f && navigator.canShare && navigator.canShare({ files: [f] })) d.files = [f];
        navigator.share(d).catch(function () {}); return;
      }
      if (navigator.clipboard) navigator.clipboard.writeText(text + ' ' + u).then(function () { say.textContent = 'Link copied. Whoever opens it sees your robot.'; }, function () { say.textContent = u; });
      else say.textContent = u;
    });
  }); };
  if (link) say.textContent = 'Somebody made this robot for you. Change anything you like.';
  addEventListener('hashchange', function () { var l = read(location.hash.slice(1)); if (l) { v = l; sent = true; draw(); say.textContent = 'Somebody made this robot for you. Change anything you like.'; } });
  draw(); root.hidden = false;
})();

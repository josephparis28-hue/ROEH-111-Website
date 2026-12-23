/* ROEH interconnected visual world: lightweight, decorative SVG scenes. */
(() => {
  'use strict';
  const init = () => {
    const main = document.querySelector('main');
    if (!main || main.dataset.worldReady) return;
    main.dataset.worldReady = 'true';
    const route =
      location.pathname
        .split('/')
        .pop()
        .replace(/\.html$/, '') || 'index';
    const studies = [
      'baptism',
      'studies',
      'tongues',
      'renew',
      'deliverance',
      'dreams',
      'healing',
      'prosperity',
      'faith',
      'kingdom',
      'authority',
      'prophecy'
    ];
    const ns = 'http://www.w3.org/2000/svg';
    const make = (tag, attrs = {}, parent) => {
      const e = document.createElementNS(ns, tag);
      Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
      if (parent) parent.append(e);
      return e;
    };
    // Shared translucent heading emblems, separate from service-card illustration geometry.
    const headerArt = {
      digital:
        '<path d="M52 82 196 48 350 91 207 125Z"/><path d="M52 82V245L207 291V125Z"/><path d="M207 125 350 91V250L207 291Z"/><path class="line" d="M73 117 184 149 M73 137 184 169 M73 176 184 209 M230 147 329 123 M230 170 329 146 M230 193 288 179 M73 228 184 261"/><circle cx="86" cy="100" r="3"/><circle cx="99" cy="103" r="3"/><circle cx="112" cy="106" r="3"/>',
      restore:
        '<path d="M58 162 197 58 340 162 340 286 58 286Z"/><path class="line" d="M39 175 197 43 358 175 M81 187H317 M155 286V224H230V286 M91 204H134V245H91Z M257 204H300V245H257Z M197 60V187 M49 300H349 M58 295V305 M340 295V305"/><path class="line" d="M112 132 195 73 282 132"/>',
      life: '<path d="M175 48H225V128H306V177H225V311H175V177H94V128H175Z"/><path class="line" d="M185 57H215V138H296V167H215V301H185V167H104V138H185Z"/>',
      about:
        '<path d="M68 194 200 129 332 194 200 259Z"/><path d="M68 194V220L200 291V259Z"/><path d="M200 259 332 194V220L200 291Z"/><path d="M185 41H215V95H268V125H215V194H185V125H132V95H185Z"/>',
      pricing:
        '<rect x="81" y="56" width="238" height="243" rx="18"/><path class="line" d="M108 105H292 M108 133H180 M108 181H180 M108 229H180 M234 134H286 M234 181H286 M234 229H286"/><circle cx="211" cy="133" r="5"/><circle cx="211" cy="181" r="5"/><circle cx="211" cy="229" r="5"/>',
      contact:
        '<path d="M64 126 200 53 336 126V282H64Z"/><path d="M94 100H306V193L200 245 94 193Z"/><path d="M64 126 200 222 336 126V282H64Z"/><path class="line" d="M65 281 156 191 M335 281 244 191 M127 133H273 M127 157H246"/>',
      privacy:
        '<path d="M200 42 315 86V167Q305 254 200 308 95 254 85 167V86Z"/><path class="line" d="M200 63 293 99V165Q284 239 200 282 116 239 107 165V99Z M172 150V130A28 28 0 0 1 228 130V150"/><rect x="150" y="147" width="100" height="70" rx="12"/><circle cx="200" cy="175" r="7"/><path class="line" d="M200 182V197"/>',
      baptism:
        '<path d="M200 45C180 95 115 139 115 190A85 85 0 0 0 285 190C285 139 220 95 200 45Z"/><path class="line" d="M136 196Q145 237 188 248 M44 279Q83 260 122 279T200 279T278 279T356 279 M66 304Q102 289 139 304T212 304T285 304T358 304"/>',
      studies:
        '<path d="M200 310C91 272 90 202 132 148Q123 202 164 212C155 133 232 113 210 37 288 100 289 154 267 198Q301 169 304 136C349 237 279 296 200 310Z"/><path d="M200 290Q151 247 202 189Q194 232 228 248Q250 267 200 290Z"/>',
      tongues:
        '<path d="M108 210Q65 166 108 65Q155 140 134 179Q161 164 166 133Q198 192 149 219Z"/><path d="M208 207Q145 160 213 29Q266 122 241 173Q273 155 278 116Q305 185 251 214Z"/><path class="line" d="M35 250C92 189 147 311 202 250S314 189 365 250 M35 278C92 217 147 339 202 278S314 217 365 278"/>',
      renew:
        '<path d="M139 298V233Q66 184 113 103Q183 28 257 84Q306 122 294 177L320 206H277L268 247H218V298Z"/><path class="line" d="M161 201Q177 147 214 106 M165 188Q130 125 112 122 M180 161Q219 147 263 122"/><circle cx="112" cy="122" r="9"/><circle cx="214" cy="106" r="9"/><circle cx="263" cy="122" r="9"/><circle cx="165" cy="188" r="9"/><path class="line" d="M112 122L165 188L214 106L263 122L180 161"/>',
      deliverance:
        '<path class="link-left" d="M188 222L159 251A64 64 0 0 1 69 161L114 116Q149 82 188 109L171 133Q147 119 134 137L89 182A35 35 0 0 0 139 231L168 202Z"/><path class="link-right" d="M212 138L241 109A64 64 0 0 1 331 199L286 244Q251 278 212 251L229 227Q253 241 266 223L311 178A35 35 0 0 0 261 129L232 158Z"/><path class="line" d="M200 104V62M200 256V298M165 176H129M235 184H271"/>',
      dreams:
        '<path d="M238 54A107 107 0 1 0 297 230A95 95 0 0 1 238 54Z"/><path d="M298 58 306 83 331 91 306 99 298 124 290 99 265 91 290 83Z M319 150 323 164 337 168 323 172 319 186 315 172 301 168 315 164Z"/><path class="line" d="M41 291Q122 224 200 282T359 267 M64 312Q146 261 227 307T352 296"/>',
      healing:
        '<path d="M200 302C143 251 41 166 83 104Q138 45 200 116Q262 45 317 104C359 166 257 251 200 302Z"/><path class="line" d="M47 186H119L145 142 175 226 205 172H353"/><path d="M186 120H214V149H243V177H214V206H186V177H157V149H186Z"/>',
      prosperity:
        '<path class="line" d="M200 307V76 M200 221Q145 192 114 124 M200 186Q248 152 280 96 M200 270Q259 237 303 179 M200 258Q146 229 82 186"/><path d="M114 124Q65 120 59 75Q111 76 114 124Z M280 96Q280 48 330 31Q329 87 280 96Z M303 179Q309 131 355 116Q353 164 303 179Z M82 186Q32 173 25 131Q78 133 82 186Z M200 76Q167 42 200 14Q233 42 200 76Z"/><path class="line" d="M144 308H256"/>',
      faith:
        '<path d="M28 300 138 165 183 210 251 90 372 300Z"/><path class="line" d="M183 210 251 90 291 150 M251 90V35 M230 56H272 M174 300Q130 268 213 243T251 150"/><path d="M213 158 251 90 293 153 263 141 246 164 233 146Z"/><path class="line" d="M126 299Q273 271 201 248T251 150"/>',
      kingdom:
        '<path d="M76 242 43 99 134 157 200 61 266 157 357 99 324 242Z"/><rect x="76" y="253" width="248" height="34" rx="7"/><path d="M200 131 223 177 200 222 177 177Z"/><path class="line" d="M76 242H324"/>',
      authority:
        '<path d="M148 220A90 90 0 1 1 235 111H366V159H335V137H310V159H279V137H235A90 90 0 0 1 148 220Z M148 160A30 30 0 1 0 148 100A30 30 0 0 0 148 160Z"/><path class="line" d="M239 125H351 M148 17V41 M54 55 73 74 M242 55 223 74 M148 233V267"/>',
      prophecy:
        '<path d="M159 288 166 134H234L241 288Z"/><path d="M143 132V65H171V88H188V65H212V88H229V65H257V132Z"/><path class="line" d="M200 65V34 M167 154 38 108 M233 154 362 108 M167 176 38 209 M233 176 362 209 M136 304H264"/><rect x="186" y="188" width="28" height="53" rx="14"/><path class="line" d="M20 288H130M270 288H380"/>'
    };
    const legacyScene = {
      'water-baptism': 'baptism',
      'receiving-the-holy-spirit': 'studies',
      'speaking-in-tongues': 'tongues',
      'renewing-the-mind': 'renew',
      'divine-healing': 'healing',
      'biblical-prosperity': 'prosperity',
      'living-by-faith': 'faith',
      'kingdom-of-heaven': 'kingdom',
      'spiritual-authority': 'authority',
      'end-time-prophecy': 'prophecy'
    };
    const page = legacyScene[route] || route;
    let sceneCount = 0;
    const scene = (kind, header = false) => {
      const box = document.createElement('div');
      box.className = 'world-scene';
      box.dataset.worldScene = kind;
      box.setAttribute('aria-hidden', 'true');
      const svg = make(
        'svg',
        { viewBox: '0 0 800 320', preserveAspectRatio: 'xMidYMid meet', focusable: 'false' },
        box
      );
      if (header) {
        box.classList.add('world-heading');
        svg.setAttribute('viewBox', '160 0 480 320');
        const id = 'heading-' + ++sceneCount,
          defs = make('defs', {}, svg);
        const gradient = make(
          'linearGradient',
          { id: id + '-glass', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
          defs
        );
        [
          ['#e8f7e6', 0.34],
          ['#5b9194', 0.22],
          ['#103745', 0.84],
          ['#d9bd81', 0.43]
        ].forEach(([color, opacity], i) =>
          make('stop', { offset: i / 3, 'stop-color': color, 'stop-opacity': opacity }, gradient)
        );
        const edge = make(
          'linearGradient',
          { id: id + '-edge', x1: '0%', y1: '0%', x2: '100%', y2: '0%' },
          defs
        );
        ['#8fe2d2', '#fff3ce', '#d9b46e'].forEach((c, i) =>
          make('stop', { offset: i / 2, 'stop-color': c }, edge)
        );
        const atmosphere = make('radialGradient', { id: id + '-halo' }, defs);
        make('stop', { offset: 0, 'stop-color': '#ffe5ac', 'stop-opacity': 0.23 }, atmosphere);
        make('stop', { offset: 1, 'stop-color': '#ffe5ac', 'stop-opacity': 0 }, atmosphere);
        make(
          'ellipse',
          {
            cx: 400,
            cy: 160,
            rx: 208,
            ry: 146,
            fill: 'url(#' + id + '-halo)',
            class: 'heading-halo'
          },
          svg
        );
        const object = make(
          'g',
          {
            class: 'world-object heading-object',
            fill: 'url(#' + id + '-glass)',
            stroke: 'url(#' + id + '-edge)',
            'stroke-width': 2.8,
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            'fill-rule': 'evenodd'
          },
          svg
        );
        if (kind === 'life') {
          // Absolute center remains 400,160 with the enlarged cross preserved at all breakpoints.
          make(
            'path',
            {
              d: 'M386.8 58 H413.2 V124 H479.2 V150.4 H413.2 V262.6 H386.8 V150.4 H320.8 V124 H386.8 Z'
            },
            object
          );
        } else {
          const glyph = make('g', { transform: 'translate(240 20) scale(.8)' }, object);
          glyph.innerHTML = headerArt[kind] || headerArt.about;
          glyph.querySelectorAll('.line').forEach((p) => p.setAttribute('fill', 'none'));
        }
        if (!['digital', 'restore'].includes(kind)) {
          object.querySelectorAll('path').forEach((path, index) => {
            path.setAttribute('pathLength', '100');
            path.style.setProperty('--delay', Math.min(index, 6) * 0.13 + 's');
          });
        }
        return box;
      }
      const defs = make('defs', {}, svg);
      const uid = 'world-' + ++sceneCount;
      const glow = make('radialGradient', { id: uid }, defs);
      make('stop', { offset: '0', 'stop-color': '#fff4ce', 'stop-opacity': '.8' }, glow);
      make('stop', { offset: '1', 'stop-color': '#527e85', 'stop-opacity': '0' }, glow);
      const light = make(
        'ellipse',
        { cx: 400, cy: 125, rx: 310, ry: 155, fill: 'url(#' + uid + ')' },
        svg
      );

      const group = make('g', { class: 'world-depth' }, svg);
      for (let i = 0; i < 7; i++) {
        const x = 365 - i * 43,
          y = 38 + i * 18;
        make(
          'path',
          {
            d:
              'M ' +
              x +
              ' 275 V ' +
              (y + 35) +
              ' Q 400 ' +
              (y - 65) +
              ' ' +
              (800 - x) +
              ' ' +
              (y + 35) +
              ' V 275',
            class: 'world-arch',
            style: '--i:' + i
          },
          group
        );
      }
      for (let i = 0; i < 9; i++)
        make(
          'path',
          { d: 'M 400 155 L ' + i * 100 + ' 320', class: 'world-ray', style: '--i:' + i },
          group
        );
      const metal = make(
        'linearGradient',
        { id: uid + '-metal', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
        defs
      );
      ['#fff4ce', '#c3a66e', '#806744', '#e8d8b0'].forEach((c, i) =>
        make('stop', { offset: i / 3, 'stop-color': c }, metal)
      );
      const stone = make(
        'linearGradient',
        { id: uid + '-stone', x1: '0%', y1: '0%', x2: '0%', y2: '100%' },
        defs
      );
      make('stop', { offset: 0, 'stop-color': '#f3f1eb' }, stone);
      make('stop', { offset: 1, 'stop-color': '#a99b80' }, stone);
      const base = make('g', { class: 'world-foundation' }, svg);
      make('ellipse', { cx: 400, cy: 286, rx: 245, ry: 25, fill: '#061923', opacity: '.65' }, base);
      make(
        'path',
        {
          d: 'M 165 264 L 400 225 L 635 264 V 279 L 400 318 L 165 279 Z',
          fill: 'url(#' + uid + '-metal)'
        },
        base
      );
      make(
        'path',
        {
          d: 'M 165 264 L 400 225 L 635 264 L 400 303 Z',
          fill: 'url(#' + uid + '-stone)',
          stroke: '#e8d8b0'
        },
        base
      );
      const art = make('g', { class: 'world-object' }, svg);
      const path = (d, i = 0) => make('path', { d, class: 'world-trace', style: '--i:' + i }, art);
      const circle = (x, y, r, i = 0) =>
        make('circle', { cx: x, cy: y, r, class: 'world-node', style: '--i:' + i }, art);
      if (kind === 'digital') {
        for (let i = 0; i < 3; i++) {
          make(
            'rect',
            {
              x: 245 + i * 100,
              y: 90 + i * 25,
              width: 180 - i * 50,
              height: 115 - i * 15,
              rx: 8,
              class: 'world-solid',
              style: '--i:' + i,
              fill: 'url(#' + uid + '-metal)'
            },
            art
          );
          path('M ' + (260 + i * 100) + ' ' + (115 + i * 25) + ' h ' + (120 - i * 35), i);
        }
      } else if (kind === 'restore') {
        const poly = (d, fill, zone = 1) => {
          const panel = make(
            'path',
            { d, fill, stroke: '#c3a66e', 'stroke-width': 1.5, 'data-zone': zone },
            art
          );
        };
        const wall = 'url(#' + uid + '-stone)';
        poly('M 250 143 L 420 185 V 266 L 250 224 Z', wall, 0);
        poly('M 420 185 L 555 112 V 193 L 420 266 Z', '#a99b80');
        poly('M 230 143 L 330 62 L 500 104 L 420 185 Z', 'url(#' + uid + '-metal)');
        poly('M 330 62 L 465 30 L 575 112 L 500 104 Z', '#527e85');
        poly('M 500 104 L 575 112 L 420 185 Z', '#806744');
        for (let i = 0; i < 4; i++) path('M ' + (270 + i * 40) + ' ' + (148 + i * 10) + ' v 81', i);
        {
          poly('M 305 190 L 345 200 V 248 L 305 238 Z', '#123d49', 0);
          poly('M 365 186 L 402 195 V 218 L 365 209 Z', '#164c52', 0);
          poly('M 450 185 L 490 163 V 188 L 450 210 Z', '#164c52');
        }
        {
          for (const [cx, cy] of [
            [205, 220],
            [590, 205],
            [550, 250]
          ]) {
            make(
              'path',
              { d: 'M ' + cx + ' ' + cy + ' v 35', stroke: '#806744', 'stroke-width': 5 },
              art
            );
            make(
              'ellipse',
              {
                cx,
                cy: cy - 12,
                rx: 22,
                ry: 32,
                fill: '#527e85',
                stroke: '#c3a66e',
                'data-zone': 2
              },
              art
            );
          }
        }
      } else if (kind === 'repair') {
        path('M 275 70 L 525 260 M 275 260 L 525 70');
        circle(400, 165, 35);
      } else if (kind === 'interior') {
        path('M 220 270 V 65 H 580 V 270 Z M 400 65 V 270 M 240 145 H 380 M 420 205 H 560');
      } else if (kind === 'exterior') {
        for (let i = 0; i < 7; i++)
          path('M ' + (190 + i * 70) + ' 270 V 100 l 12 -18 l 12 18 V 270', i);
        path('M 190 155 H 635 M 190 225 H 635');
      } else if (kind === 'landscape') {
        for (let i = 0; i < 5; i++) {
          const x = 240 + i * 80;
          path(
            'M ' +
              x +
              ' 275 V 150 Q ' +
              (x - 50) +
              ' 100 ' +
              x +
              ' 65 Q ' +
              (x + 50) +
              ' 100 ' +
              x +
              ' 150',
            i
          );
        }
        path('M 160 275 H 640');
      } else if (kind === 'assessment') {
        path('M 280 55 H 520 V 275 H 280 Z');
        for (let i = 0; i < 4; i++) {
          const y = 105 + i * 42;
          path('M 310 ' + y + ' l 10 10 l 18 -22 M 355 ' + y + ' H 490', i);
        }
      } else if (kind === 'baptism') {
        for (let i = 0; i < 7; i++)
          path(
            'M 100 ' +
              (125 + i * 23) +
              ' Q 250 ' +
              (65 + i * 23) +
              ' 400 ' +
              (125 + i * 23) +
              ' T 700 ' +
              (125 + i * 23),
            i
          );
        circle(400, 80, 35);
      } else if (kind === 'studies') {
        for (let i = 0; i < 5; i++) {
          const w = 65 - i * 9;
          path(
            'M 400 45 Q ' +
              (400 + w) +
              ' 130 ' +
              (400 + w) +
              ' 185 Q 400 285 ' +
              (400 - w) +
              ' 185 Q ' +
              (400 - w) +
              ' 125 400 45',
            i
          );
        }
      } else if (kind === 'tongues') {
        for (let i = 0; i < 9; i++)
          path(
            'M 110 ' +
              (100 + i * 15) +
              ' C 250 ' +
              (10 + i * 15) +
              ' 310 ' +
              (240 - i * 9) +
              ' 400 160 S 570 ' +
              (10 + i * 15) +
              ' 690 ' +
              (100 + i * 15),
            i
          );
      } else if (kind === 'renew') {
        for (let i = 0; i < 7; i++)
          path(
            'M 120 ' +
              (55 + i * 32) +
              ' L ' +
              (240 + i * 15) +
              ' ' +
              (260 - i * 25) +
              ' Q 400 160 680 ' +
              (55 + i * 32),
            i
          );
      } else if (kind === 'deliverance') {
        path('M 170 270 V 70 H 325 V 270 M 475 270 V 70 H 630 V 270');
        path('M 325 70 L 245 105 V 285 L 325 270 M 475 70 L 555 105 V 285 L 475 270');
      } else if (kind === 'dreams') {
        for (let i = 0; i < 12; i++) {
          const a = i * 2.4;
          circle(
            400 + Math.cos(a) * (50 + i * 12),
            140 + Math.sin(a) * (35 + i * 5),
            3 + (i % 4),
            i
          );
        }
        path('M 170 280 Q 400 120 630 280');
      } else if (kind === 'healing') {
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          path('M 400 160 L ' + (400 + 100 * Math.cos(a)) + ' ' + (160 + 100 * Math.sin(a)), i);
        }
        circle(400, 160, 100);
        circle(400, 160, 65);
      } else if (kind === 'prosperity') {
        for (let i = 0; i < 7; i++) {
          const x = 220 + i * 60;
          path('M ' + x + ' 280 V ' + (95 + Math.abs(i - 3) * 15), i);
          circle(x, 95 + Math.abs(i - 3) * 15, 18, i);
        }
      } else if (kind === 'faith') {
        path('M 400 160 V 45 M 400 90 L 320 55 M 400 110 L 480 70');
        for (let i = 0; i < 7; i++)
          path('M 400 160 Q ' + (220 + i * 60) + ' 210 ' + (160 + i * 80) + ' 290', i);
      } else if (kind === 'authority') {
        for (let i = 0; i < 6; i++) {
          const w = 180 - i * 25,
            y = 270 - i * 36;
          path(
            'M ' +
              (400 - w) +
              ' ' +
              y +
              ' H ' +
              (400 + w) +
              ' L ' +
              (400 + w - 20) +
              ' ' +
              (y - 18) +
              ' H ' +
              (400 - w + 20) +
              ' Z',
            i
          );
        }
        circle(400, 45, 22);
      } else if (kind === 'prophecy') {
        path('M 120 160 H 680');
        for (let i = 0; i < 7; i++) {
          const x = 130 + i * 90;
          circle(x, 160, 13, i);
          path('M ' + x + ' 160 V ' + (i % 2 ? 235 : 85), i);
        }
      } else if (kind === 'kingdom') {
        for (let i = 0; i < 5; i++) {
          const x = 220 + i * 90;
          path('M ' + x + ' 270 V ' + (90 + Math.abs(i - 2) * 25) + ' H ' + (x + 60) + ' V 270', i);
        }
        path('M 190 270 H 650 M 180 285 H 660');
      } else {
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 6,
            x = 400 + 190 * Math.cos(a),
            y = 160 + 105 * Math.sin(a);
          path('M 400 160 L ' + x + ' ' + y, i);
          circle(x, y, 9, i);
        }
        circle(400, 160, 35);
      }
      return box;
    };
    const hero = main.querySelector('.stage,.subhero');
    if (hero) {
      const graphic = scene(page === 'index' ? 'digital' : page, true);
      hero.append(graphic);
      hero.classList.add('world-hero');
      if (page === 'index' && 'MutationObserver' in window)
        new MutationObserver(() => {
          const kind = hero.dataset.scene;
          if (kind && graphic.dataset.worldScene !== kind) {
            const next = scene(kind, true);
            graphic.replaceChildren(...next.childNodes);
            graphic.dataset.worldScene = kind;
          }
        }).observe(hero, { attributes: true, attributeFilter: ['data-scene'] });
    }
    // Supporting illustrations use the same lightweight scene system.
    if (page === 'life') {
      main.querySelectorAll('.resource-card[id^="starter-"]').forEach((card) => {
        const i = Number(card.id.split('-').pop()) - 1;
        if (studies[i] && !card.querySelector('.world-scene')) card.prepend(scene(studies[i]));
      });
    }
    if (page === 'restore') {
      const kinds = ['repair', 'interior', 'exterior', 'landscape', 'assessment', 'restore'];
      main.querySelectorAll('#restore-services .service-tile').forEach((card, i) => {
        if (kinds[i]) card.prepend(scene(kinds[i]));
      });
    }
    if (page === 'digital') {
      const kinds = ['digital', 'assessment', 'digital', 'repair', 'digital', 'authority'];
      main.querySelectorAll('#digital-services .service-tile').forEach((card, i) => {
        if (!card.querySelector('.world-scene')) card.prepend(scene(kinds[i % kinds.length]));
      });
    }
    const explorer = main.querySelector('.restore-explorer');
    if (explorer) {
      const old = explorer.querySelector(':scope > svg');
      if (old) old.replaceWith(scene('restore'));
      const buttons = [...explorer.querySelectorAll('button[data-area]')];
      const descriptions = [
        'Minor drywall, painting preparation, shelving, caulking, doors and cabinets.',
        'Eligible fence and gate repairs and exterior upkeep.',
        'Lawn assessments, seasonal plans, seeding and landscape improvements.',
        'Maintenance walkthroughs, general repairs and improvement planning.'
      ];
      const choose = (i) => {
        buttons.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
        explorer
          .querySelectorAll('[data-zone]')
          .forEach((e) => e.classList.toggle('active', Number(e.dataset.zone) === i || i === 3));
        explorer.querySelector('[data-area-title]').textContent = buttons[i].textContent;
        explorer.querySelector('[data-area-description]').textContent = descriptions[i];
      };
      buttons.forEach((b, i) => b.addEventListener('click', () => choose(i)));
      choose(0);
    }
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if ('IntersectionObserver' in window && !motion.matches) {
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('world-arrived');
              observer.unobserve(e.target);
            }
          }),
        { threshold: 0.08 }
      );
      main
        .querySelectorAll(
          '.world-scene,.resource-card,.journey-card,.service-tile,.planning-panel,.package,.price-preview-grid article,.value-grid article'
        )
        .forEach((e) => observer.observe(e));
    }
    if (!motion.matches && hero) {
      let pending = false,
        lastProgress = 0;
      const update = () => {
        pending = false;
        if (motion.matches) return;
        // The initial, unscrolled state is already supplied by the CSS default.
        if (scrollY === 0) {
          if (lastProgress !== 0) {
            lastProgress = 0;
            hero.style.setProperty('--world-scroll', '0');
          }
          return;
        }
        const rect = hero.getBoundingClientRect();
        if (rect.bottom <= 0 || rect.top >= innerHeight) return;
        const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
        if (progress !== lastProgress) {
          lastProgress = progress;
          hero.style.setProperty('--world-scroll', String(progress));
        }
      };
      const queue = () => {
        if (!motion.matches && !pending) {
          pending = true;
          requestAnimationFrame(update);
        }
      };
      addEventListener('scroll', queue, { passive: true });
      if (scrollY !== 0) queue();
    }
  };
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

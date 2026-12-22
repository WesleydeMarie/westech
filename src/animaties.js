// Animaties in blogposts. Gebruik in een post een losse regel: ::animatie <naam>
// Elke animatie is statische SVG met CSS keyframes, zonder script, zodat hij binnen de CSP van de site werkt.
import React from 'react';

const BASE = `
.ta{margin:2rem 0}
.ta-frame{background:#ffffff;border:1px solid #cbd5e1;border-top:4px solid #1e40af;border-radius:10px;overflow:hidden;box-shadow:0 1px 2px rgba(15,23,42,.04),0 12px 32px rgba(15,23,42,.06)}
.ta svg{display:block;width:100%;height:auto}
.ta text{font-family:Inter,-apple-system,'Segoe UI',Roboto,Arial,sans-serif}
.ta text:not([fill]){fill:#0f172a}
.ta .m{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.ta .mu:not([fill]){fill:#64748b}
.ta figcaption{font-size:14px;color:#6b7280;margin-top:.6rem;line-height:1.5}
@media (prefers-reduced-motion:reduce){.ta *{animation:none!important}}
`;

const A = {};

/* 7 · Custom SIT: primary element, supporting element, confidence */
A.sit = {
  caption: 'Een patroon alleen geeft weinig zekerheid. Staat er een ondersteunend woord in de buurt, dan stijgt de match naar high confidence.',
  css: `
.sit .p{animation:sitp 10s infinite}
.sit .s{animation:sits 10s infinite}
.sit .x{animation:sitx 10s infinite}
.sit .f{transform-box:fill-box;transform-origin:left center;animation:sitf 10s infinite}
.sit .hi{animation:sith 10s infinite}
@keyframes sitp{0%,12%{opacity:0}18%,92%{opacity:1}98%,100%{opacity:0}}
@keyframes sits{0%,40%{opacity:0}46%,92%{opacity:1}98%,100%{opacity:0}}
@keyframes sitx{0%,54%{opacity:0}60%,92%{opacity:1}98%,100%{opacity:0}}
@keyframes sitf{0%,14%{transform:scaleX(0)}22%,44%{transform:scaleX(.333)}62%,92%{transform:scaleX(1)}98%,100%{transform:scaleX(0)}}
@keyframes sith{0%,62%{opacity:0}68%,92%{opacity:1}98%,100%{opacity:0}}`,
  svg: `<svg class="sit" viewBox="0 0 800 400" role="img" aria-label="Een custom SIT herkent een klantnummer en een ondersteunend woord">
<rect x="40" y="50" width="720" height="110" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
<text x="64" y="84" class="mu" font-size="15">Document</text>
<rect class="s" x="164" y="104" width="148" height="36" rx="5" fill="rgba(30,64,175,.15)" stroke="#1e40af" stroke-width="2"/>
<rect class="p" x="322" y="104" width="124" height="36" rx="5" fill="rgba(249,115,22,.18)" stroke="#f97316" stroke-width="2"/>
<text x="64" y="130" class="m" font-size="22">Betreft klantnummer KL-482913, factuur april</text>
<g class="p"><text x="334" y="196" font-size="17" fill="#f97316">Primary element</text><text x="334" y="218" class="mu m" font-size="14">regex KL-\\d{6}</text></g>
<g class="s"><text x="304" y="196" text-anchor="end" font-size="17" fill="#1e40af">Supporting element</text><text x="304" y="218" text-anchor="end" class="mu m" font-size="14">keyword</text></g>
<g class="x"><path d="M238 232 v14 h146 v-14" fill="none" stroke="#64748b" stroke-width="2"/><text x="311" y="270" text-anchor="middle" class="mu" font-size="14">binnen de ingestelde afstand</text></g>
<text x="64" y="316" font-size="16" class="mu">Confidence</text>
<rect x="64" y="330" width="672" height="26" rx="13" fill="#e2e8f0"/>
<rect class="f" x="64" y="330" width="672" height="26" rx="13" fill="#1e40af"/>
<line x1="288" y1="330" x2="288" y2="356" stroke="#ffffff" stroke-width="3"/><line x1="512" y1="330" x2="512" y2="356" stroke="#ffffff" stroke-width="3"/>
<text x="176" y="380" text-anchor="middle" class="mu" font-size="14">Low</text><text x="400" y="380" text-anchor="middle" class="mu" font-size="14">Medium</text><text x="624" y="380" text-anchor="middle" class="mu" font-size="14">High</text>
<text class="hi" x="736" y="316" text-anchor="end" font-size="16" fill="#1e40af">high confidence match</text>
</svg>`
};

/* 8 · Agents als nieuwe identiteiten */
const person = (x, y) => `<g transform="translate(${x} ${y})"><circle cx="0" cy="-10" r="9" fill="#cbd5e1"/><path d="M-15 16 q15 -22 30 0z" fill="#cbd5e1"/></g>`;
const agent = (x, y, c) => `<g class="ag ${c}" transform="translate(${x} ${y})"><g class="pop"><polygon points="0,-20 17,-10 17,10 0,20 -17,10 -17,-10" fill="rgba(30,64,175,.15)" stroke="#1e40af" stroke-width="2.5"/><circle cx="-6" cy="-2" r="2.5" fill="#1e40af"/><circle cx="6" cy="-2" r="2.5" fill="#1e40af"/><text x="0" y="40" text-anchor="middle" class="m" font-size="12" fill="#1e40af">Agent ID</text></g></g>`;
A.agents = {
  caption: 'Agents komen erbij als nieuwe identiteiten in je tenant, elk met een eigen Agent ID in Entra.',
  css: `
.agents .pop{transform-box:fill-box;transform-origin:center}
.agents .a1 .pop{animation:agp1 10s infinite}.agents .a2 .pop{animation:agp2 10s infinite}.agents .a3 .pop{animation:agp3 10s infinite}
.agents .l1{animation:agl1 10s infinite}.agents .l2{animation:agl2 10s infinite}.agents .l3{animation:agl3 10s infinite}
.agents .ln{stroke-dasharray:400}
@keyframes agp1{0%,10%{opacity:0;transform:scale(.3)}16%,92%{opacity:1;transform:scale(1)}98%,100%{opacity:0}}
@keyframes agp2{0%,30%{opacity:0;transform:scale(.3)}36%,92%{opacity:1;transform:scale(1)}98%,100%{opacity:0}}
@keyframes agp3{0%,50%{opacity:0;transform:scale(.3)}56%,92%{opacity:1;transform:scale(1)}98%,100%{opacity:0}}
@keyframes agl1{0%,16%{stroke-dashoffset:400}26%,92%{stroke-dashoffset:0}98%,100%{stroke-dashoffset:400}}
@keyframes agl2{0%,36%{stroke-dashoffset:400}46%,92%{stroke-dashoffset:0}98%,100%{stroke-dashoffset:400}}
@keyframes agl3{0%,56%{stroke-dashoffset:400}66%,92%{stroke-dashoffset:0}98%,100%{stroke-dashoffset:400}}`,
  svg: `<svg class="agents" viewBox="0 0 800 400" role="img" aria-label="Agents verschijnen naast gebruikers in de tenant en krijgen een identiteit in Entra">
<rect x="40" y="40" width="480" height="320" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
<text x="64" y="74" class="mu" font-size="15">Jouw tenant</text>
${[110, 190, 270, 350, 430].map(x => person(x, 130)).join('')}
${[110, 190, 270].map(x => person(x, 210)).join('')}
${agent(350, 205, 'a1')}${agent(430, 205, 'a2')}${agent(110, 285, 'a3')}
${[190, 270, 350, 430].map(x => person(x, 290)).join('')}
<rect x="590" y="150" width="170" height="100" rx="10" fill="#f8fafc" stroke="#1e40af" stroke-width="2"/>
<text x="675" y="194" text-anchor="middle" font-size="18">Microsoft Entra</text>
<text x="675" y="220" text-anchor="middle" class="mu m" font-size="13">agent identities</text>
<path class="ln l1" d="M368 205 C480 205 520 200 590 200" fill="none" stroke="#1e40af" stroke-width="2"/>
<path class="ln l2" d="M448 205 C520 210 540 215 590 215" fill="none" stroke="#1e40af" stroke-width="2"/>
<path class="ln l3" d="M128 285 C330 330 520 300 590 235" fill="none" stroke="#1e40af" stroke-width="2"/>
</svg>`
};

/* 9 · DSPM for AI: zien is niet tegenhouden */
const dot = (cls, c, y) => `<circle class="${cls}" cx="0" cy="${y}" r="9" fill="${c}"/>`;
A.dspm = {
  caption: 'DSPM for AI laat zien welke gevoelige data naar AI-apps gaat. Pas met een policy wordt die ook tegengehouden.',
  css: `
.dspm .g1{animation:dsg 3s linear infinite}.dspm .g2{animation:dsg 3s linear infinite -1s}.dspm .g3{animation:dsg 3s linear infinite -2s}
.dspm .r1{animation:dsr1 12s linear infinite}.dspm .r2{animation:dsr2 12s linear infinite}
.dspm .b1{animation:dsb1 12s linear infinite}.dspm .b2{animation:dsb2 12s linear infinite}
.dspm .gate{transform-box:fill-box;transform-origin:center top;animation:dsgate 12s infinite}
.dspm .pol{animation:dspol 12s infinite}.dspm .open{animation:dsopen 12s infinite}
.dspm .eye{animation:dseye 2.4s ease-in-out infinite}
@keyframes dsg{from{transform:translateX(150px)}to{transform:translateX(650px)}}
@keyframes dsr1{0%{transform:translateX(150px);opacity:1}30%{transform:translateX(650px);opacity:1}31%,100%{opacity:0;transform:translateX(650px)}}
@keyframes dsr2{0%,14%{opacity:0;transform:translateX(150px)}15%{opacity:1;transform:translateX(150px)}44%{opacity:1;transform:translateX(650px)}45%,100%{opacity:0;transform:translateX(650px)}}
@keyframes dsb1{0%,54%{opacity:0;transform:translateX(150px)}55%{opacity:1;transform:translateX(150px)}68%{opacity:1;transform:translateX(385px)}72%{transform:translateX(375px)}80%{opacity:0;transform:translateX(375px)}100%{opacity:0}}
@keyframes dsb2{0%,70%{opacity:0;transform:translateX(150px)}71%{opacity:1;transform:translateX(150px)}84%{opacity:1;transform:translateX(385px)}88%{transform:translateX(375px)}96%,100%{opacity:0;transform:translateX(375px)}}
@keyframes dsgate{0%,48%{transform:scaleY(0)}53%,95%{transform:scaleY(1)}100%{transform:scaleY(0)}}
@keyframes dspol{0%,48%{opacity:0}53%,95%{opacity:1}100%{opacity:0}}
@keyframes dsopen{0%,46%{opacity:1}50%,96%{opacity:0}100%{opacity:1}}
@keyframes dseye{0%,100%{opacity:.75}50%{opacity:1}}`,
  svg: `<svg class="dspm" viewBox="0 0 800 400" role="img" aria-label="Prompts met gevoelige data gaan eerst ongehinderd naar AI-apps en worden na het aanzetten van een policy tegengehouden">
<rect x="40" y="150" width="110" height="110" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><text x="95" y="210" text-anchor="middle" font-size="15">Gebruikers</text>
<rect x="650" y="130" width="120" height="150" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>
<text x="710" y="172" text-anchor="middle" font-size="14" class="mu">AI-apps</text>
<text x="710" y="202" text-anchor="middle" font-size="15">Copilot</text><text x="710" y="228" text-anchor="middle" font-size="15">ChatGPT</text><text x="710" y="254" text-anchor="middle" font-size="15">Gemini</text>
<line x1="150" y1="205" x2="650" y2="205" stroke="#e2e8f0" stroke-width="44" stroke-linecap="round"/>
<g class="eye" transform="translate(400 92)"><path d="M-46 0 Q0 -36 46 0 Q0 36 -46 0z" fill="none" stroke="#1e40af" stroke-width="3"/><circle r="12" fill="#1e40af"/></g>
<text x="400" y="146" text-anchor="middle" font-size="15" fill="#1e40af">DSPM for AI ziet alles</text>
${dot('g1', '#94a3b8', 205)}${dot('g2', '#94a3b8', 205)}${dot('g3', '#94a3b8', 205)}
${dot('r1', '#f97316', 205)}${dot('r2', '#f97316', 205)}${dot('b1', '#f97316', 205)}${dot('b2', '#f97316', 205)}
<rect class="gate" x="396" y="175" width="8" height="60" rx="3" fill="#f97316"/>
<text class="open" x="400" y="290" text-anchor="middle" font-size="16" fill="#64748b">Geen policy: gevoelige prompts gaan door</text>
<text class="pol" x="400" y="290" text-anchor="middle" font-size="16" fill="#f97316">DLP-policy actief: gevoelige prompts gestopt</text>
<circle cx="70" cy="340" r="7" fill="#f97316"/><text x="84" y="345" font-size="13" class="mu">bevat gevoelige data</text>
<circle cx="250" cy="340" r="7" fill="#94a3b8"/><text x="264" y="345" font-size="13" class="mu">gewone prompt</text>
</svg>`
};

/* 10 · Copilot als zaklamp */
const folder = (x, y, cls, badge) => `<g class="${cls}" transform="translate(${x} ${y})"><path d="M-34 -18 h22 l6 7 h40 v39 h-68z" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="2"/>${badge ? `<g class="bd"><rect x="-30" y="26" width="60" height="20" rx="10" fill="#f97316"/><text x="0" y="40" text-anchor="middle" font-size="12" fill="#ffffff" font-weight="600">Iedereen</text></g>` : ''}</g>`;
A.oversharing = {
  caption: 'Copilot maakt niets nieuws openbaar. Het laat zien wat al te breed gedeeld stond.',
  css: `
.ovs .beam{transform-box:view-box;transform-origin:400px 380px;animation:ovb 10s ease-in-out infinite}
.ovs .c1 path,.ovs .c1 .bd{animation:ov1 10s infinite}.ovs .c2 path,.ovs .c2 .bd{animation:ov2 10s infinite}
.ovs .c3 path,.ovs .c3 .bd{animation:ov3 10s infinite}.ovs .c4 path,.ovs .c4 .bd{animation:ov4 10s infinite}
.ovs .lit path{fill:#fff7ed;stroke:#f97316}
@keyframes ovb{0%{transform:rotate(-58deg);opacity:0}6%{opacity:.9}70%{transform:rotate(58deg);opacity:.9}80%,100%{transform:rotate(58deg);opacity:0}}
@keyframes ov1{0%,16%{opacity:.25}20%,94%{opacity:1}100%{opacity:.25}}
@keyframes ov2{0%,30%{opacity:.25}34%,94%{opacity:1}100%{opacity:.25}}
@keyframes ov3{0%,46%{opacity:.25}50%,94%{opacity:1}100%{opacity:.25}}
@keyframes ov4{0%,60%{opacity:.25}64%,94%{opacity:1}100%{opacity:.25}}`,
  svg: `<svg class="ovs" viewBox="0 0 800 400" role="img" aria-label="Copilot schijnt als een zaklamp door een donker archief en laat te breed gedeelde mappen oplichten">
<defs><linearGradient id="ovg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fdba74" stop-opacity=".55"/><stop offset="1" stop-color="#fdba74" stop-opacity="0"/></linearGradient></defs>
${folder(130, 80, 'dim')}${folder(130, 170, 'c1 lit', 1)}${folder(130, 260, 'dim')}
${folder(290, 80, 'c2 lit', 1)}${folder(290, 170, 'dim')}${folder(290, 260, 'c2 lit', 1)}
${folder(510, 80, 'dim')}${folder(510, 170, 'c3 lit', 1)}${folder(510, 260, 'dim')}
${folder(670, 80, 'c4 lit', 1)}${folder(670, 170, 'dim')}${folder(670, 260, 'dim')}
<style>.ovs .dim{opacity:.3}</style>
<path class="beam" d="M400 380 L330 20 Q400 0 470 20 Z" fill="url(#ovg)"/>
<rect x="372" y="352" width="56" height="40" rx="12" fill="#f8fafc" stroke="#1e40af" stroke-width="2"/>
<text x="400" y="377" text-anchor="middle" font-size="13" fill="#1e40af">Copilot</text>
</svg>`
};

/* 13 + 29 · Externe mail uit de grounding */
const env = (cls, c, lbl) => `<g class="${cls}"><rect x="-26" y="-17" width="52" height="34" rx="4" fill="#f8fafc" stroke="${c}" stroke-width="2.5"/><path d="M-26 -17 L0 4 L26 -17" fill="none" stroke="${c}" stroke-width="2"/>${lbl ? `<text x="0" y="36" text-anchor="middle" class="m" font-size="12" fill="${c}">${lbl}</text>` : ''}</g>`;
A.grounding = {
  caption: 'De DLP-conditie laat interne mail door naar Copilot en houdt mail van externe afzenders buiten de grounding.',
  css: `
.gro .i1{animation:gri 6s linear infinite}.gro .i2{animation:gri 6s linear infinite -2s}.gro .i3{animation:gri 6s linear infinite -4s}
.gro .e1{animation:gre 6s linear infinite -1s}.gro .e2{animation:gre 6s linear infinite -4s}
.gro .flt{animation:grf 3s ease-in-out infinite}
@keyframes gri{0%{transform:translate(90px,200px);opacity:0}8%{opacity:1}90%{opacity:1}100%{transform:translate(640px,200px);opacity:0}}
@keyframes gre{0%{transform:translate(90px,200px);opacity:0}8%{opacity:1}50%{transform:translate(375px,200px)}58%{transform:translate(380px,240px) rotate(18deg)}75%,100%{transform:translate(370px,330px) rotate(40deg);opacity:0}}
@keyframes grf{0%,100%{opacity:.7}50%{opacity:1}}`,
  svg: `<svg class="gro" viewBox="0 0 800 400" role="img" aria-label="Interne mails gaan naar Copilot, mails van externe afzenders worden door een DLP-filter tegengehouden">
<text x="60" y="110" font-size="15" class="mu">Mailbox</text>
<rect class="flt" x="398" y="120" width="10" height="160" rx="5" fill="#f97316"/>
<text x="403" y="104" text-anchor="middle" font-size="15" fill="#f97316">DLP-conditie</text>
<text x="403" y="306" text-anchor="middle" font-size="13" class="mu">afzender is extern</text>
<rect x="660" y="140" width="110" height="120" rx="14" fill="#f8fafc" stroke="#1e40af" stroke-width="2"/>
<text x="715" y="196" text-anchor="middle" font-size="16" fill="#1e40af">Copilot</text><text x="715" y="218" text-anchor="middle" font-size="13" class="mu">grounding</text>
${env('i1', '#1e40af')}${env('i2', '#1e40af')}${env('i3', '#1e40af')}${env('e1', '#f97316', 'extern')}${env('e2', '#f97316', 'extern')}
<rect x="60" y="350" width="12" height="12" rx="2" fill="#1e40af"/><text x="80" y="361" font-size="13" class="mu">interne afzender</text>
<rect x="220" y="350" width="12" height="12" rx="2" fill="#f97316"/><text x="240" y="361" font-size="13" class="mu">externe afzender</text>
</svg>`
};

/* 26 · Auto-labeling: ruis eruit in simulatie */
A.autolabel = {
  caption: 'In simulatie stroomt eerst alles door, ook de false positives. Pas als je die met gerichte instellingen hebt weggewerkt, zet je de policy aan.',
  css: `
.alb .t1{animation:alt 2.6s linear infinite}.alb .t2{animation:alt 2.6s linear infinite -1.3s}
.alb .fa{animation:alfa 12s linear infinite}.alb .fb{animation:alfa 12s linear infinite -1.6s}.alb .fc{animation:alfa 12s linear infinite -3.2s}
.alb .oa{animation:alo 12s linear infinite}.alb .ob{animation:alo 12s linear infinite -1.6s}
.alb .kn{animation:alkn 12s infinite}.alb .sim{animation:alsim 12s infinite}.alb .on{animation:alon 12s infinite}
@keyframes alt{0%{transform:translate(400px,40px);opacity:0}10%{opacity:1}55%{transform:translate(400px,230px)}100%{transform:translate(400px,330px);opacity:0}}
@keyframes alfa{0%{transform:translate(380px,40px);opacity:0}3%{opacity:1}20%{transform:translate(400px,230px)}30%{transform:translate(400px,330px);opacity:1}32%,100%{opacity:0;transform:translate(400px,330px)}}
@keyframes alo{0%,58%{opacity:0;transform:translate(420px,40px)}60%{opacity:1;transform:translate(420px,40px)}70%{transform:translate(430px,150px)}80%{transform:translate(560px,200px);opacity:1}88%,100%{transform:translate(600px,260px);opacity:0}}
@keyframes alkn{0%,46%{opacity:0}52%,96%{opacity:1}100%{opacity:0}}
@keyframes alsim{0%,52%{opacity:1}56%,100%{opacity:0}}
@keyframes alon{0%,72%{opacity:0}76%,96%{opacity:1}100%{opacity:0}}`,
  svg: `<svg class="alb" viewBox="0 0 800 400" role="img" aria-label="Een trechter laat eerst ook false positives door, na tuning worden die eruit gefilterd">
<path d="M290 60 L510 60 L430 220 L430 290 L370 290 L370 220 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
<text x="400" y="44" text-anchor="middle" font-size="15" class="mu">matches uit SharePoint en OneDrive</text>
<rect x="330" y="320" width="140" height="44" rx="8" fill="#f8fafc" stroke="#1e40af" stroke-width="2"/>
<text x="400" y="348" text-anchor="middle" font-size="15" fill="#1e40af">gelabeld</text>
<circle class="t1" r="9" fill="#1e40af"/><circle class="t2" r="9" fill="#1e40af"/>
<circle class="fa" r="9" fill="#f97316"/><circle class="fb" r="9" fill="#f97316"/><circle class="fc" r="9" fill="#f97316"/>
<circle class="oa" r="9" fill="#f97316"/><circle class="ob" r="9" fill="#f97316"/>
<g class="kn"><text x="60" y="120" font-size="15" fill="#f97316">tuning</text>
<text x="60" y="150" font-size="15">nabijheid van keywords</text><text x="60" y="178" font-size="15">hogere confidence</text><text x="60" y="206" font-size="15">uitsluitingen</text></g>
<text class="sim" x="740" y="120" text-anchor="end" font-size="17" fill="#f97316">Simulatie</text>
<text class="on" x="740" y="120" text-anchor="end" font-size="17" fill="#1e40af">Policy aan</text>
<text x="740" y="150" text-anchor="end" font-size="13" class="mu">oranje is een false positive</text>
</svg>`
};

/* 17 · Handmatig label overschrijven alleen bij lagere prioriteit */
const tag = (x, y, c, t, cls) => `<g class="${cls || ''}"><rect x="${x}" y="${y}" width="190" height="32" rx="16" fill="${c}"/><text x="${x + 95}" y="${y + 21}" text-anchor="middle" font-size="14" style="fill:#ffffff" font-weight="600">${t}</text></g>`;
A.labelprioriteit = {
  caption: 'Met overschrijven aan vervangt auto-labeling een handmatig label alleen als dat een lagere prioriteit heeft. Een hoger label blijft staan.',
  css: `
.lbp .scan{animation:lbs 10s ease-in-out infinite}
.lbp .old{animation:lbo 10s infinite}.lbp .new{animation:lbn 10s infinite}.lbp .keep{animation:lbk 10s infinite}
@keyframes lbs{0%{transform:translateY(0);opacity:0}5%{opacity:1}55%{transform:translateY(250px);opacity:1}60%,100%{transform:translateY(250px);opacity:0}}
@keyframes lbo{0%,24%{opacity:1}28%,94%{opacity:0}100%{opacity:1}}
@keyframes lbn{0%,24%{opacity:0}28%,94%{opacity:1}100%{opacity:0}}
@keyframes lbk{0%,50%{opacity:0}55%,94%{opacity:1}100%{opacity:0}}`,
  svg: `<svg class="lbp" viewBox="0 0 800 400" role="img" aria-label="Een lager handmatig label wordt overschreven, een hoger handmatig label blijft staan">
<text x="560" y="58" font-size="15" class="mu">prioriteit</text>
${tag(560, 74, '#dc2626', 'Strikt vertrouwelijk')}${tag(560, 118, '#f97316', 'Vertrouwelijk')}${tag(560, 162, '#1e3a8a', 'Algemeen')}${tag(560, 206, '#94a3b8', 'Openbaar')}
<path d="M780 230 V84" stroke="#64748b" stroke-width="2"/><path d="M774 92 L780 80 L786 92" fill="none" stroke="#64748b" stroke-width="2"/>
<rect x="60" y="80" width="240" height="96" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><text x="80" y="108" font-size="15">Offerte.docx</text><text x="80" y="128" class="mu" font-size="12">handmatig gelabeld</text>
${tag(80, 136, '#1e3a8a', 'Algemeen', 'old')}${tag(80, 136, '#f97316', 'Vertrouwelijk', 'new')}
<rect x="60" y="230" width="240" height="96" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><text x="80" y="258" font-size="15">Fusiedossier.docx</text><text x="80" y="278" class="mu" font-size="12">handmatig gelabeld</text>
${tag(80, 286, '#dc2626', 'Strikt vertrouwelijk')}
<g class="keep"><text x="320" y="308" font-size="14" fill="#dc2626">hoger, blijft staan</text></g>
<g class="new"><text x="320" y="158" font-size="14" fill="#f97316">lager, overschreven</text></g>
<g class="scan"><rect x="40" y="62" width="280" height="4" rx="2" fill="#1e40af"/><text x="330" y="70" font-size="13" fill="#1e40af">auto-labeling: Vertrouwelijk</text></g>
</svg>`
};

/* 20 · Extern blokkeren per domein */
const dom = (x, y, t, cls) => `<g class="${cls}"><rect x="${x - 82}" y="${y - 18}" width="164" height="36" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="m" font-size="13">${t}</text></g>`;
const DOMS = [[150, 80, 'partner.nl'], [150, 200, 'leverancier.com'], [150, 320, 'gemeente.nl'], [650, 120, 'adviseur.eu'], [650, 280, 'risico-domein.com']];
A.externblokkeren = {
  caption: 'Vroeger blokkeerde de DLP-actie alle externe toegang tegelijk. Nu blokkeer je één domein of gast en blijft de rest van je samenwerking werken.',
  css: `
.exb .ok{animation:exok 12s infinite}.exb .cut{animation:excut 12s infinite}.exb .bad{animation:exbad 12s infinite}
.exb .t1{animation:ext1 12s infinite}.exb .t2{animation:ext2 12s infinite}
@keyframes exok{0%,12%{stroke:#1e40af;stroke-dasharray:none}16%,44%{stroke:#dc2626;stroke-dasharray:6 8}50%,100%{stroke:#1e40af;stroke-dasharray:none}}
@keyframes excut{0%,12%{stroke:#1e40af;stroke-dasharray:none}16%,44%{stroke:#dc2626;stroke-dasharray:6 8}50%,62%{stroke:#1e40af;stroke-dasharray:none}66%,96%{stroke:#dc2626;stroke-dasharray:6 8}100%{stroke:#1e40af}}
@keyframes exbad{0%,62%{opacity:0}66%,96%{opacity:1}100%{opacity:0}}
@keyframes ext1{0%,46%{opacity:1}50%,100%{opacity:0}}
@keyframes ext2{0%,46%{opacity:0}50%,96%{opacity:1}100%{opacity:0}}`,
  svg: `<svg class="exb" viewBox="0 0 800 400" role="img" aria-label="Eerst worden alle externe domeinen geblokkeerd, daarna alleen één risicovol domein">
${DOMS.map(([x, y], i) => `<line class="${i === 4 ? 'cut' : 'ok'}" x1="400" y1="200" x2="${x}" y2="${y}" stroke="#1e40af" stroke-width="3"/>`).join('')}
${DOMS.map(([x, y, t]) => dom(x, y, t, '')).join('')}
<rect x="335" y="160" width="130" height="80" rx="10" fill="#f8fafc" stroke="#1e40af" stroke-width="2"/>
<text x="400" y="196" text-anchor="middle" font-size="15">Contract.docx</text><text x="400" y="218" text-anchor="middle" class="mu" font-size="12">SharePoint</text>
<g class="bad"><circle cx="560" cy="250" r="16" fill="#dc2626"/><path d="M553 250 h14" stroke="#ffffff" stroke-width="3"/></g>
<text class="t1" x="400" y="380" text-anchor="middle" font-size="16" fill="#dc2626">Vroeger: alle externe toegang dicht</text>
<text class="t2" x="400" y="380" text-anchor="middle" font-size="16" fill="#1e40af">Nu: alleen het domein met risico dicht</text>
</svg>`
};

/* 23 · Triage Agent ruimt op, met goedkeuring */
const tiles = () => { let s = ''; const hot = [3, 8, 12, 17, 21, 26, 30, 33, 38, 44]; for (let i = 0; i < 48; i++) { const x = 60 + (i % 12) * 40, y = 70 + Math.floor(i / 12) * 52; const h = hot.includes(i); s += `<g class="${h ? 'hot' : ''}" transform="translate(${x} ${y})"><rect width="30" height="40" rx="3" fill="#e2e8f0" stroke="#cbd5e1"/>${h ? '<rect class="mk" width="30" height="40" rx="3" fill="none" stroke-width="3"/><circle class="lk" cx="15" cy="20" r="7" fill="#1e40af"/>' : ''}</g>`; } return s; };
A.triage = {
  caption: 'De Triage Agent vindt gevoelige data in duizenden bestanden. Opschonen gebeurt pas na een menselijke goedkeuring.',
  css: `
.tri .sw{animation:trsw 12s linear infinite}
.tri .mk{animation:trmk 12s infinite}.tri .lk{transform-box:fill-box;transform-origin:center;animation:trlk 12s infinite}
.tri .ap{animation:trap 12s infinite}
@keyframes trsw{0%{transform:translateX(0);opacity:0}3%{opacity:1}30%{transform:translateX(480px);opacity:1}33%,100%{transform:translateX(480px);opacity:0}}
@keyframes trmk{0%,14%{stroke:transparent}20%,58%{stroke:#f97316}62%,94%{stroke:#1e40af}100%{stroke:transparent}}
@keyframes trlk{0%,60%{opacity:0;transform:scale(.2)}66%,94%{opacity:1;transform:scale(1)}100%{opacity:0}}
@keyframes trap{0%,36%{opacity:0}42%,94%{opacity:1}100%{opacity:0}}`,
  svg: `<svg class="tri" viewBox="0 0 800 400" role="img" aria-label="Een agent markeert gevoelige bestanden, een mens keurt goed, daarna worden ze opgeschoond">
<text x="60" y="52" font-size="15" class="mu">SharePoint en OneDrive · Needs Attention</text>
${tiles()}
<rect class="sw" x="56" y="62" width="4" height="210" rx="2" fill="#f97316"/>
<g class="ap"><rect x="590" y="110" width="170" height="120" rx="12" fill="#f8fafc" stroke="#1e40af" stroke-width="2"/>
<circle cx="640" cy="160" r="16" fill="none" stroke="#0f172a" stroke-width="2.5"/><path d="M618 200 q22 -24 44 0" fill="none" stroke="#0f172a" stroke-width="2.5"/>
<path d="M690 160 l12 12 l22 -24" fill="none" stroke="#1e40af" stroke-width="4"/>
<text x="675" y="222" text-anchor="middle" font-size="14" fill="#1e40af">goedgekeurd</text></g>
<rect x="60" y="300" width="12" height="12" rx="2" fill="#f97316"/><text x="80" y="311" font-size="13" class="mu">gevonden door de agent</text>
<rect x="260" y="300" width="12" height="12" rx="2" fill="#1e40af"/><text x="280" y="311" font-size="13" class="mu">opgeschoond na goedkeuring</text>
</svg>`
};

/* 24 · Alert aggregation */
const alertChip = (i) => `<g class="al a${i}"><rect x="-90" y="-15" width="180" height="30" rx="6" fill="#f8fafc" stroke="#f97316" stroke-width="2"/><text x="-76" y="5" font-size="13" class="m" fill="#f97316">DLP</text><text x="-40" y="5" font-size="12" class="mu">regel ${i + 1} · gebruiker A</text></g>`;
A.aggregatie = {
  caption: 'Eén handeling die meerdere DLP-regels raakt, werd een stapel losse alerts. Met aggregation wordt het één alert per gebruiker.',
  css: `
${[0, 1, 2, 3, 4, 5].map(i => `.agg .a${i}{animation:agin${i} 10s infinite}
@keyframes agin${i}{0%,${4 + i * 5}%{transform:translate(860px,${80 + i * 42}px);opacity:0}${9 + i * 5}%,46%{transform:translate(260px,${80 + i * 42}px);opacity:1}58%,100%{transform:translate(560px,200px);opacity:0}}`).join('\n')}
.agg .one{transform-box:fill-box;transform-origin:center;animation:agone 10s infinite}
@keyframes agone{0%,54%{opacity:0;transform:scale(.6)}60%,94%{opacity:1;transform:scale(1)}100%{opacity:0}}`,
  svg: `<svg class="agg" viewBox="0 0 800 400" role="img" aria-label="Zes losse DLP-alerts van dezelfde gebruiker smelten samen tot één alert">
<text x="260" y="52" text-anchor="middle" font-size="15" class="mu">losse alerts</text>
${[0, 1, 2, 3, 4, 5].map(alertChip).join('')}
<g class="one"><rect x="460" y="140" width="290" height="120" rx="12" fill="#f8fafc" stroke="#1e40af" stroke-width="2.5"/>
<text x="484" y="176" font-size="17" fill="#1e40af">1 alert</text><text x="484" y="204" font-size="15">gebruiker A</text><text x="484" y="230" font-size="13" class="mu m">6 events · 6 regels</text></g>
</svg>`
};

/* 27 · Adaptive Protection: risk level stuurt Conditional Access */
A.adaptive = {
  caption: 'Het insider risk level van een gebruiker is een conditie in Conditional Access. Een voorbeeldinrichting: bij Moderate sterkere authenticatie, bij Elevated blokkeren.',
  css: `
.adp .nd{transform-box:view-box;transform-origin:220px 280px;animation:adn 12s ease-in-out infinite}
.adp .s1{animation:ad1 12s infinite}.adp .s2{animation:ad2 12s infinite}.adp .s3{animation:ad3 12s infinite}
@keyframes adn{0%,20%{transform:rotate(-60deg)}30%,52%{transform:rotate(0deg)}62%,90%{transform:rotate(60deg)}100%{transform:rotate(-60deg)}}
@keyframes ad1{0%,24%{opacity:1}28%,96%{opacity:0}100%{opacity:1}}
@keyframes ad2{0%,26%{opacity:0}30%,56%{opacity:1}60%,100%{opacity:0}}
@keyframes ad3{0%,58%{opacity:0}62%,92%{opacity:1}96%,100%{opacity:0}}`,
  svg: `<svg class="adp" viewBox="0 0 800 400" role="img" aria-label="Een risicometer loopt op van Minor naar Elevated en Conditional Access wordt strenger">
<text x="220" y="70" text-anchor="middle" font-size="15" class="mu">Insider risk level</text>
<path d="M90 280 A130 130 0 0 1 155 167" fill="none" stroke="#1e40af" stroke-width="22"/>
<path d="M160 164 A130 130 0 0 1 280 164" fill="none" stroke="#ea580c" stroke-width="22"/>
<path d="M285 167 A130 130 0 0 1 350 280" fill="none" stroke="#dc2626" stroke-width="22"/>
<text x="92" y="320" text-anchor="middle" font-size="14">Minor</text><text x="220" y="125" text-anchor="middle" font-size="14">Moderate</text><text x="350" y="320" text-anchor="middle" font-size="14">Elevated</text>
<g class="nd"><path d="M216 280 L220 175 L224 280z" fill="#0f172a"/></g><circle cx="220" cy="280" r="12" fill="#0f172a"/>
<path d="M380 220 H450" stroke="#64748b" stroke-width="2"/><path d="M442 214 L452 220 L442 226" fill="none" stroke="#64748b" stroke-width="2"/>
<rect x="470" y="140" width="290" height="160" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
<text x="490" y="174" font-size="15" class="mu">Conditional Access</text>
<g class="s1"><text x="490" y="222" font-size="22" fill="#1e40af">Toegang</text><text x="490" y="250" font-size="13" class="mu">geen extra eisen</text></g>
<g class="s2"><text x="490" y="222" font-size="22" fill="#ea580c">Sterkere authenticatie</text><text x="490" y="250" font-size="13" class="mu">authentication strength vereist</text></g>
<g class="s3"><text x="490" y="222" font-size="22" fill="#dc2626">Geblokkeerd</text><text x="490" y="250" font-size="13" class="mu">toegang tot apps geweigerd</text></g>
</svg>`
};

/* 13 · Information protection scanner: discovery, daarna enforce */
A.scanner = {
  caption: 'De scanner loopt de share in rondes af. In discovery rapporteert hij alleen wat hij zou labelen. Pas met enforce aan krijgen die bestanden echt een label.',
  css: `

.scn .bar{animation:scnb 14s linear infinite}
.scn .d1{animation:scd1 14s infinite}.scn .d2{animation:scd2 14s infinite}
@keyframes scnb{0%{transform:translateY(0);opacity:1}40%{transform:translateY(260px);opacity:1}42%,48%{transform:translateY(260px);opacity:0}49%{transform:translateY(0);opacity:0}50%{transform:translateY(0);opacity:1}90%{transform:translateY(260px);opacity:1}93%,100%{transform:translateY(260px);opacity:0}}
@keyframes scd1{0%,44%{opacity:1}48%,100%{opacity:0}}
@keyframes scd2{0%,47%{opacity:0}51%,92%{opacity:1}96%,100%{opacity:0}}
.scn .h1{animation:sch1 14s infinite}.scn .l1{transform-box:fill-box;transform-origin:center;animation:scl1 14s infinite}
@keyframes sch1{0%,7.7%{opacity:0}9.7%,92%{opacity:1}96%,100%{opacity:0}}
@keyframes scl1{0%,57.7%{opacity:0;transform:scale(.4)}59.7%,92%{opacity:1;transform:scale(1)}96%,100%{opacity:0}}
.scn .h2{animation:sch2 14s infinite}.scn .l2{transform-box:fill-box;transform-origin:center;animation:scl2 14s infinite}
@keyframes sch2{0%,20.0%{opacity:0}22.0%,92%{opacity:1}96%,100%{opacity:0}}
@keyframes scl2{0%,70.0%{opacity:0;transform:scale(.4)}72.0%,92%{opacity:1;transform:scale(1)}96%,100%{opacity:0}}
.scn .h3{animation:sch3 14s infinite}.scn .l3{transform-box:fill-box;transform-origin:center;animation:scl3 14s infinite}
@keyframes sch3{0%,32.3%{opacity:0}34.3%,92%{opacity:1}96%,100%{opacity:0}}
@keyframes scl3{0%,82.3%{opacity:0;transform:scale(.4)}84.3%,92%{opacity:1;transform:scale(1)}96%,100%{opacity:0}}`,
  svg: `<svg class="scn" viewBox="0 0 800 400" role="img" aria-label="De scanner loopt een fileshare af. In de eerste ronde markeert hij alleen bestanden met gevoelige data, in de tweede ronde krijgen die een label">
<rect x="40" y="110" width="190" height="120" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
<text x="135" y="146" text-anchor="middle" font-size="16" font-weight="600">Scanner</text>
<text x="135" y="168" text-anchor="middle" class="mu" font-size="13">Windows Server</text>
<rect x="68" y="186" width="134" height="26" rx="13" fill="#eef2ff"/><text x="135" y="204" text-anchor="middle" class="m" font-size="12" style="fill:#1e40af">MIPScanner</text>
<ellipse cx="135" cy="276" rx="44" ry="10" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="2"/><path d="M91 276 v34 a44 10 0 0 0 88 0 v-34" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="2"/>
<text x="135" y="340" text-anchor="middle" class="mu" font-size="13">SQL-configuratie</text>
<line x1="135" y1="230" x2="135" y2="264" stroke="#cbd5e1" stroke-width="2"/>
<path d="M232 170 H312" stroke="#64748b" stroke-width="2" stroke-dasharray="5 5"/><path d="M304 164 L314 170 L304 176" fill="none" stroke="#64748b" stroke-width="2"/>
<rect x="320" y="70" width="420" height="270" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
<text x="336" y="60" class="m mu" font-size="13">\\\\fs01\\afdelingen</text>
<g transform="translate(380 125)"><path d="M-20 -30 h28 l12 12 v48 h-40z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M8 -30 v12 h12" fill="none" stroke="#cbd5e1" stroke-width="2"/><line x1="-13" y1="-6" x2="13" y2="-6" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="4" x2="13" y2="4" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="14" x2="5" y2="14" stroke="#e2e8f0" stroke-width="3"/></g><g transform="translate(480 125)"><rect class="h1" x="-30" y="-38" width="60" height="76" rx="6" fill="rgba(249,115,22,.12)" stroke="#f97316" stroke-width="3"/><path d="M-20 -30 h28 l12 12 v48 h-40z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M8 -30 v12 h12" fill="none" stroke="#cbd5e1" stroke-width="2"/><line x1="-13" y1="-6" x2="13" y2="-6" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="4" x2="13" y2="4" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="14" x2="5" y2="14" stroke="#e2e8f0" stroke-width="3"/><g class="l1"><rect x="-44" y="22" width="88" height="20" rx="10" fill="#1e40af"/><text x="0" y="36" text-anchor="middle" font-size="11" font-weight="600" style="fill:#ffffff">Vertrouwelijk</text></g></g><g transform="translate(580 125)"><path d="M-20 -30 h28 l12 12 v48 h-40z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M8 -30 v12 h12" fill="none" stroke="#cbd5e1" stroke-width="2"/><line x1="-13" y1="-6" x2="13" y2="-6" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="4" x2="13" y2="4" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="14" x2="5" y2="14" stroke="#e2e8f0" stroke-width="3"/></g><g transform="translate(680 125)"><path d="M-20 -30 h28 l12 12 v48 h-40z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M8 -30 v12 h12" fill="none" stroke="#cbd5e1" stroke-width="2"/><line x1="-13" y1="-6" x2="13" y2="-6" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="4" x2="13" y2="4" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="14" x2="5" y2="14" stroke="#e2e8f0" stroke-width="3"/></g><g transform="translate(380 205)"><path d="M-20 -30 h28 l12 12 v48 h-40z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M8 -30 v12 h12" fill="none" stroke="#cbd5e1" stroke-width="2"/><line x1="-13" y1="-6" x2="13" y2="-6" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="4" x2="13" y2="4" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="14" x2="5" y2="14" stroke="#e2e8f0" stroke-width="3"/></g><g transform="translate(480 205)"><path d="M-20 -30 h28 l12 12 v48 h-40z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M8 -30 v12 h12" fill="none" stroke="#cbd5e1" stroke-width="2"/><line x1="-13" y1="-6" x2="13" y2="-6" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="4" x2="13" y2="4" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="14" x2="5" y2="14" stroke="#e2e8f0" stroke-width="3"/></g><g transform="translate(580 205)"><path d="M-20 -30 h28 l12 12 v48 h-40z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M8 -30 v12 h12" fill="none" stroke="#cbd5e1" stroke-width="2"/><line x1="-13" y1="-6" x2="13" y2="-6" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="4" x2="13" y2="4" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="14" x2="5" y2="14" stroke="#e2e8f0" stroke-width="3"/></g><g transform="translate(680 205)"><rect class="h2" x="-30" y="-38" width="60" height="76" rx="6" fill="rgba(249,115,22,.12)" stroke="#f97316" stroke-width="3"/><path d="M-20 -30 h28 l12 12 v48 h-40z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M8 -30 v12 h12" fill="none" stroke="#cbd5e1" stroke-width="2"/><line x1="-13" y1="-6" x2="13" y2="-6" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="4" x2="13" y2="4" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="14" x2="5" y2="14" stroke="#e2e8f0" stroke-width="3"/><g class="l2"><rect x="-44" y="22" width="88" height="20" rx="10" fill="#1e40af"/><text x="0" y="36" text-anchor="middle" font-size="11" font-weight="600" style="fill:#ffffff">Vertrouwelijk</text></g></g><g transform="translate(380 285)"><rect class="h3" x="-30" y="-38" width="60" height="76" rx="6" fill="rgba(249,115,22,.12)" stroke="#f97316" stroke-width="3"/><path d="M-20 -30 h28 l12 12 v48 h-40z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M8 -30 v12 h12" fill="none" stroke="#cbd5e1" stroke-width="2"/><line x1="-13" y1="-6" x2="13" y2="-6" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="4" x2="13" y2="4" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="14" x2="5" y2="14" stroke="#e2e8f0" stroke-width="3"/><g class="l3"><rect x="-44" y="22" width="88" height="20" rx="10" fill="#1e40af"/><text x="0" y="36" text-anchor="middle" font-size="11" font-weight="600" style="fill:#ffffff">Vertrouwelijk</text></g></g><g transform="translate(480 285)"><path d="M-20 -30 h28 l12 12 v48 h-40z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M8 -30 v12 h12" fill="none" stroke="#cbd5e1" stroke-width="2"/><line x1="-13" y1="-6" x2="13" y2="-6" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="4" x2="13" y2="4" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="14" x2="5" y2="14" stroke="#e2e8f0" stroke-width="3"/></g><g transform="translate(580 285)"><path d="M-20 -30 h28 l12 12 v48 h-40z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M8 -30 v12 h12" fill="none" stroke="#cbd5e1" stroke-width="2"/><line x1="-13" y1="-6" x2="13" y2="-6" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="4" x2="13" y2="4" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="14" x2="5" y2="14" stroke="#e2e8f0" stroke-width="3"/></g><g transform="translate(680 285)"><path d="M-20 -30 h28 l12 12 v48 h-40z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M8 -30 v12 h12" fill="none" stroke="#cbd5e1" stroke-width="2"/><line x1="-13" y1="-6" x2="13" y2="-6" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="4" x2="13" y2="4" stroke="#e2e8f0" stroke-width="3"/><line x1="-13" y1="14" x2="5" y2="14" stroke="#e2e8f0" stroke-width="3"/></g>
<g class="bar"><rect x="322" y="72" width="416" height="6" fill="#1e40af" opacity=".85"/><rect x="322" y="78" width="416" height="22" fill="rgba(30,64,175,.08)"/></g>
<g class="d1"><text x="530" y="376" text-anchor="middle" font-size="15" style="fill:#c2410c" font-weight="600">Ronde 1 · discovery: alleen rapporteren</text></g>
<g class="d2"><text x="530" y="376" text-anchor="middle" font-size="15" style="fill:#1e40af" font-weight="600">Ronde 2 · enforce aan: label toepassen</text></g>
</svg>`
};

/* 42 · Authentication context: het label op de site vraagt om een Conditional Access-policy */
A.authcontext = {
  caption: 'Op de site met het label Algemeen vraagt SharePoint niets extra. Op de site met Strikt vertrouwelijk vraagt het label om authentication context c1, en Conditional Access beslist. Vanaf een niet-compliant privé-laptop komt dezelfde gebruiker er niet in.',
  css: `
.acx .da{animation:acda 16s linear infinite}.acx .db{animation:acdb 16s linear infinite}.acx .dc{animation:acdc 16s linear infinite}
.acx .gt{animation:acgt 16s infinite}
.acx .ok1{animation:acok1 16s infinite}.acx .ok2{animation:acok2 16s infinite}.acx .no{animation:acno 16s infinite}
.acx .k1{animation:ack1 16s infinite}.acx .k2{animation:ack2 16s infinite}.acx .kx{animation:ackx 16s infinite}
.acx .v1{animation:acv1 16s infinite}.acx .v2{animation:acv2 16s infinite}
.acx .t1{animation:act1 16s infinite}.acx .t2{animation:act2 16s infinite}.acx .t3{animation:act3 16s infinite}
@keyframes acda{0%{transform:translate(170px,200px);opacity:0}1%{opacity:1}5%{transform:translate(230px,200px)}7%{transform:translate(260px,110px)}18%{transform:translate(590px,110px);opacity:1}19%,100%{transform:translate(590px,110px);opacity:0}}
@keyframes acdb{0%,22%{transform:translate(170px,200px);opacity:0}23%{transform:translate(170px,200px);opacity:1}27%{transform:translate(230px,200px)}29%{transform:translate(260px,290px)}34%,48%{transform:translate(345px,290px);opacity:1}55%{transform:translate(590px,290px);opacity:1}56%,100%{transform:translate(590px,290px);opacity:0}}
@keyframes acdc{0%,61%{transform:translate(170px,200px);opacity:0}62%{transform:translate(170px,200px);opacity:1}65%{transform:translate(230px,200px)}67%{transform:translate(260px,290px)}71%,80%{transform:translate(345px,290px);opacity:1}84%,100%{transform:translate(345px,290px);opacity:0}}
@keyframes acgt{0%,34%{stroke:#1e40af}36%,52%{stroke:#f97316}55%,70%{stroke:#1e40af}72%,94%{stroke:#dc2626}98%,100%{stroke:#1e40af}}
@keyframes acok1{0%,17%{opacity:0}19%,57%{opacity:1}60%,100%{opacity:0}}
@keyframes acok2{0%,53%{opacity:0}55%,57%{opacity:1}60%,100%{opacity:0}}
@keyframes acno{0%,72%{opacity:0}74%,94%{opacity:1}98%,100%{opacity:0}}
@keyframes ack1{0%,38%{opacity:0}40%,54%{opacity:1}57%,71%{opacity:0}73%,94%{opacity:1}98%,100%{opacity:0}}
@keyframes ack2{0%,43%{opacity:0}45%,54%{opacity:1}57%,100%{opacity:0}}
@keyframes ackx{0%,75%{opacity:0}77%,94%{opacity:1}98%,100%{opacity:0}}
@keyframes acv1{0%,58%{opacity:1}60%,97%{opacity:0}100%{opacity:1}}
@keyframes acv2{0%,58%{opacity:0}60%,96%{opacity:1}99%,100%{opacity:0}}
@keyframes act1{0%,20%{opacity:1}22%,97%{opacity:0}100%{opacity:1}}
@keyframes act2{0%,21%{opacity:0}23%,57%{opacity:1}59%,100%{opacity:0}}
@keyframes act3{0%,59%{opacity:0}61%,95%{opacity:1}98%,100%{opacity:0}}`,
  svg: `<svg class="acx" viewBox="0 0 800 400" role="img" aria-label="Een gebruiker opent eerst een site met het label Algemeen zonder extra eisen. Daarna een site met het label Strikt vertrouwelijk, waar Conditional Access via authentication context c1 MFA en een compliant device controleert. Vanaf een privé-laptop wordt de toegang geweigerd">
<text class="t1" x="400" y="40" text-anchor="middle" font-size="16" fill="#1e40af" font-weight="600">Label Algemeen: SharePoint vraagt niets extra</text>
<text class="t2" x="400" y="40" text-anchor="middle" font-size="16" fill="#ea580c" font-weight="600">Strikt vertrouwelijk: het label vraagt authentication context c1</text>
<text class="t3" x="400" y="40" text-anchor="middle" font-size="16" fill="#dc2626" font-weight="600">Privé-laptop: Conditional Access weigert de toegang</text>
<path d="M170 200 H230 L260 110 H600" fill="none" stroke="#cbd5e1" stroke-width="3"/>
<path d="M230 200 L260 290 H600" fill="none" stroke="#cbd5e1" stroke-width="3"/>
<rect x="40" y="160" width="130" height="80" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
<rect x="86" y="172" width="38" height="25" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="2"/><path d="M78 201 H132 L128 206 H82 Z" fill="#0f172a"/>
<text class="v1" x="105" y="226" text-anchor="middle" font-size="13">beheerde laptop</text>
<text class="v2" x="105" y="226" text-anchor="middle" font-size="13" fill="#ea580c">privé-laptop</text>
<rect x="600" y="70" width="170" height="80" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
<text x="685" y="100" text-anchor="middle" font-size="15">Projecten</text>
<rect x="630" y="114" width="110" height="22" rx="11" fill="#1e3a8a"/><text x="685" y="129" text-anchor="middle" font-size="12" font-weight="600" style="fill:#ffffff">Algemeen</text>
<rect x="600" y="250" width="170" height="80" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
<text x="685" y="280" text-anchor="middle" font-size="15">Fusie en overname</text>
<rect x="615" y="294" width="140" height="22" rx="11" fill="#dc2626"/><text x="685" y="309" text-anchor="middle" font-size="12" font-weight="600" style="fill:#ffffff">Strikt vertrouwelijk</text>
<circle class="da" r="9" fill="#1e40af"/><circle class="db" r="9" fill="#1e40af"/><circle class="dc" r="9" fill="#f97316"/>
<rect class="gt" x="360" y="255" width="130" height="70" rx="8" fill="#ffffff" stroke="#1e40af" stroke-width="3"/>
<text x="425" y="283" text-anchor="middle" font-size="13">Conditional Access</text>
<text x="425" y="304" text-anchor="middle" class="m mu" font-size="12">context c1</text>
<text class="k1" x="425" y="350" text-anchor="middle" font-size="13" fill="#1e40af">phishing-resistant MFA ✓</text>
<text class="k2" x="425" y="372" text-anchor="middle" font-size="13" fill="#1e40af">compliant device ✓</text>
<text class="kx" x="425" y="372" text-anchor="middle" font-size="13" fill="#dc2626">compliant device ✗</text>
<g class="ok1"><circle cx="770" cy="70" r="13" fill="#1e40af"/><path d="M764 70 l5 5 l8 -9" fill="none" stroke="#ffffff" stroke-width="3"/></g>
<g class="ok2"><circle cx="770" cy="250" r="13" fill="#1e40af"/><path d="M764 250 l5 5 l8 -9" fill="none" stroke="#ffffff" stroke-width="3"/></g>
<g class="no"><circle cx="345" cy="250" r="13" fill="#dc2626"/><path d="M339 244 l12 12 M351 244 l-12 12" stroke="#ffffff" stroke-width="3"/></g>
</svg>`
};

/* 42 · De keten achter een label met authentication context, en waar hij breekt */
const lkBox = (x, cls) => `<rect class="${cls}" x="${x}" y="100" width="165" height="120" rx="10" fill="#f8fafc" stroke="#1e40af" stroke-width="2"/>`;
const lkArrow = (x, cls) => `<path class="${cls}" d="M${x} 160 H${x + 22}" fill="none" stroke="#1e40af" stroke-width="3"/><path class="${cls}h" d="M${x + 16} 154 L${x + 24} 160 L${x + 16} 166" fill="none" stroke="#1e40af" stroke-width="3"/>`;
A.labelketen = {
  caption: 'Een label met authentication context werkt alleen als de hele keten klopt: de context in Entra, een policy die erop gericht is, het label in Purview en de site die het label draagt. De schakel die het makkelijkst breekt, is de laatste, want de site-eigenaar kan het label zelf wijzigen.',
  css: `
.lkt .b1{animation:lkb1 14s infinite}.lkt .b2{animation:lkb2 14s infinite}.lkt .b3{animation:lkb3 14s infinite}.lkt .b4{animation:lkb4 14s infinite}
.lkt .c1,.lkt .c1h{animation:lkc1 14s infinite}.lkt .c2,.lkt .c2h{animation:lkc2 14s infinite}
.lkt .c3,.lkt .c3h{animation:lkc3 14s infinite}
.lkt .red{animation:lkred 14s infinite}.lkt .blue{animation:lkblue 14s infinite}
.lkt .on{animation:lkon 14s infinite}.lkt .off{animation:lkoff 14s infinite}.lkt .own{animation:lkown 14s infinite}
.lkt .q1{animation:lkq1 14s infinite}.lkt .q2{animation:lkq2 14s infinite}
@keyframes lkb1{0%,2%{opacity:0}7%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes lkb2{0%,13%{opacity:0}18%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes lkb3{0%,24%{opacity:0}29%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes lkb4{0%,35%{opacity:0}40%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes lkc1{0%,8%{opacity:0}12%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes lkc2{0%,19%{opacity:0}23%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes lkc3{0%,30%{opacity:0;stroke:#1e40af;stroke-dasharray:none}34%,64%{opacity:1;stroke:#1e40af;stroke-dasharray:none}67%,95%{opacity:1;stroke:#dc2626;stroke-dasharray:4 4}99%,100%{opacity:0}}
@keyframes lkred{0%,35%{opacity:0}40%,64%{opacity:1}67%,100%{opacity:0}}
@keyframes lkblue{0%,64%{opacity:0}67%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes lkon{0%,43%{opacity:0}47%,64%{opacity:1}67%,100%{opacity:0}}
@keyframes lkoff{0%,67%{opacity:0}70%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes lkown{0%,58%{opacity:0}62%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes lkq1{0%,2%{opacity:0}6%,56%{opacity:1}60%,100%{opacity:0}}
@keyframes lkq2{0%,61%{opacity:0}65%,95%{opacity:1}99%,100%{opacity:0}}`,
  svg: `<svg class="lkt" viewBox="0 0 800 400" role="img" aria-label="Vier blokken worden aan elkaar gekoppeld: authentication context in Entra, een Conditional Access-policy, een label in Purview en een SharePoint-site. Daarna wijzigt de site-eigenaar het label en breekt de laatste koppeling">
<text class="q1" x="400" y="52" text-anchor="middle" font-size="16" fill="#1e40af" font-weight="600">Vier schakels, één keten</text>
<text class="q2" x="400" y="52" text-anchor="middle" font-size="16" fill="#dc2626" font-weight="600">De site-eigenaar kiest een ander label en de keten is weg</text>
<g class="b1">${lkBox(20, '')}<text x="102" y="128" text-anchor="middle" font-size="12" class="mu">Microsoft Entra</text>
<text x="102" y="158" text-anchor="middle" font-size="15">Authentication</text><text x="102" y="178" text-anchor="middle" font-size="15">context <tspan class="m">c1</tspan></text>
<text x="102" y="204" text-anchor="middle" font-size="11" class="mu">gepubliceerd naar apps</text></g>
${lkArrow(188, 'c1')}
<g class="b2">${lkBox(215, '')}<text x="297" y="128" text-anchor="middle" font-size="12" class="mu">Conditional Access</text>
<text x="297" y="156" text-anchor="middle" font-size="15">Doel: <tspan class="m">c1</tspan></text>
<text x="297" y="180" text-anchor="middle" font-size="12">authentication strength</text><text x="297" y="198" text-anchor="middle" font-size="12">compliant device</text></g>
${lkArrow(383, 'c2')}
<g class="b3">${lkBox(410, '')}<text x="492" y="128" text-anchor="middle" font-size="12" class="mu">Microsoft Purview</text>
<text x="492" y="156" text-anchor="middle" font-size="15">Sensitivity label</text>
<rect x="427" y="168" width="130" height="22" rx="11" fill="#dc2626"/><text x="492" y="183" text-anchor="middle" font-size="11" font-weight="600" style="fill:#ffffff">Strikt vertrouwelijk</text>
<text x="492" y="208" text-anchor="middle" font-size="11" class="mu">scope: groups &amp; sites</text></g>
${lkArrow(578, 'c3')}
<g class="b4">${lkBox(605, '')}<text x="687" y="128" text-anchor="middle" font-size="12" class="mu">SharePoint</text>
<text x="687" y="156" text-anchor="middle" font-size="15">Fusie en overname</text>
<g class="red"><rect x="622" y="168" width="130" height="22" rx="11" fill="#dc2626"/><text x="687" y="183" text-anchor="middle" font-size="11" font-weight="600" style="fill:#ffffff">Strikt vertrouwelijk</text></g>
<g class="blue"><rect x="622" y="168" width="130" height="22" rx="11" fill="#1e3a8a"/><text x="687" y="183" text-anchor="middle" font-size="11" font-weight="600" style="fill:#ffffff">Algemeen</text></g></g>
<g class="on"><rect x="617" y="240" width="140" height="30" rx="15" fill="#dbeafe"/><text x="687" y="260" text-anchor="middle" font-size="13" fill="#1e40af" font-weight="600">c1 wordt gevraagd</text></g>
<g class="off"><rect x="617" y="240" width="140" height="30" rx="15" fill="#fee2e2"/><text x="687" y="260" text-anchor="middle" font-size="13" fill="#dc2626" font-weight="600">c1 vervalt</text></g>
<g class="own"><circle cx="687" cy="306" r="11" fill="#cbd5e1"/><path d="M669 340 q18 -26 36 0z" fill="#cbd5e1"/><text x="687" y="364" text-anchor="middle" font-size="13" class="mu">site-eigenaar</text></g>
</svg>`
};

/* 43 · Session control: per bestand beslissen tijdens een sessie vanaf een onbeheerd apparaat */
const scDoc = (cls, c) => `<g class="${cls}"><path d="M-13 -17 h18 l8 8 v26 h-26z" fill="#ffffff" stroke="${c}" stroke-width="2.5"/><path d="M5 -17 v8 h8" fill="none" stroke="${c}" stroke-width="2"/></g>`;
const scLock = (cls) => `<g class="${cls}"><path d="M-13 -17 h18 l8 8 v26 h-26z" fill="#ffffff" stroke="#f97316" stroke-width="2.5"/><rect x="-6" y="0" width="12" height="9" rx="2" fill="#f97316"/><path d="M-3.5 0 v-4 a3.5 3.5 0 0 1 7 0 v4" fill="none" stroke="#f97316" stroke-width="2"/></g>`;
const scTxt = (cls) => `<g class="${cls}"><path d="M-13 -17 h18 l8 8 v26 h-26z" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2.5"/><text x="0" y="8" text-anchor="middle" font-size="9" fill="#64748b" class="m">txt</text></g>`;
const scRow = (y, name, tag, c) => `<rect x="40" y="${y - 30}" width="200" height="60" rx="8" fill="#ffffff" stroke="#e2e8f0"/><text x="56" y="${y - 6}" font-size="14">${name}</text><text x="56" y="${y + 16}" font-size="12" fill="${c}" font-weight="600">${tag}</text>`;
A.sessioncontrol = {
  caption: 'Dezelfde sessie, drie bestanden, drie uitkomsten. Een gewoon bestand gaat door, een ongelabeld bestand met gevoelige inhoud krijgt bij de download een label met encryptie, en een bestand met het hoogste label wordt vervangen door een tekstbestand.',
  css: `
.ssc .m1{animation:scm1 14s linear infinite}.ssc .m2{animation:scm2 14s linear infinite}.ssc .m2b{animation:scm2b 14s linear infinite}
.ssc .m3{animation:scm3 14s linear infinite}.ssc .m3b{animation:scm3b 14s linear infinite}
.ssc .a1{animation:sca1 14s infinite}.ssc .a2{animation:sca2 14s infinite}.ssc .a3{animation:sca3 14s infinite}
.ssc .r1{animation:scr1 14s infinite}.ssc .r2{animation:scr2 14s infinite}.ssc .r3{animation:scr3 14s infinite}
.ssc .gt{animation:scgt 14s infinite}
@keyframes scm1{0%,2%{transform:translate(255px,120px);opacity:0}3%{opacity:1}18%{transform:translate(600px,120px);opacity:1}19%,100%{transform:translate(600px,120px);opacity:0}}
@keyframes scm2{0%,29%{transform:translate(255px,205px);opacity:0}30%{transform:translate(255px,205px);opacity:1}37%,43%{transform:translate(400px,205px);opacity:1}44%,100%{transform:translate(400px,205px);opacity:0}}
@keyframes scm2b{0%,43%{transform:translate(400px,205px);opacity:0}44%{transform:translate(400px,205px);opacity:1}51%{transform:translate(600px,205px);opacity:1}52%,100%{transform:translate(600px,205px);opacity:0}}
@keyframes scm3{0%,57%{transform:translate(255px,290px);opacity:0}58%{transform:translate(255px,290px);opacity:1}65%,71%{transform:translate(400px,290px);opacity:1}72%,100%{transform:translate(400px,290px);opacity:0}}
@keyframes scm3b{0%,71%{transform:translate(400px,290px);opacity:0}72%{transform:translate(400px,290px);opacity:1}79%{transform:translate(600px,290px);opacity:1}80%,100%{transform:translate(600px,290px);opacity:0}}
@keyframes sca1{0%,6%{opacity:0}8%,24%{opacity:1}27%,100%{opacity:0}}
@keyframes sca2{0%,35%{opacity:0}37%,52%{opacity:1}55%,100%{opacity:0}}
@keyframes sca3{0%,63%{opacity:0}65%,80%{opacity:1}83%,100%{opacity:0}}
@keyframes scr1{0%,17%{opacity:0}19%,94%{opacity:1}98%,100%{opacity:0}}
@keyframes scr2{0%,50%{opacity:0}52%,94%{opacity:1}98%,100%{opacity:0}}
@keyframes scr3{0%,78%{opacity:0}80%,94%{opacity:1}98%,100%{opacity:0}}
@keyframes scgt{0%,6%{stroke:#1e40af}8%,24%{stroke:#1e40af}36%,52%{stroke:#f97316}64%,80%{stroke:#dc2626}84%,100%{stroke:#1e40af}}`,
  svg: `<svg class="ssc" viewBox="0 0 800 400" role="img" aria-label="Drie bestanden gaan vanuit SharePoint door een session policy naar een privé-laptop. Het eerste gaat door, het tweede krijgt een label met encryptie, het derde wordt vervangen door een tekstbestand">
<text x="140" y="60" text-anchor="middle" font-size="15" class="mu">SharePoint</text>
${scRow(120, 'Projectplan.docx', 'Algemeen', '#1e3a8a')}${scRow(205, 'Klantlijst.xlsx', 'geen label, bevat BSN', '#64748b')}${scRow(290, 'Fusie.docx', 'Strikt vertrouwelijk', '#dc2626')}
<path d="M240 120 H560 M240 205 H560 M240 290 H560" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="6 6"/>
<rect class="gt" x="335" y="78" width="130" height="250" rx="10" fill="#f8fafc" stroke="#1e40af" stroke-width="3"/>
<text x="400" y="104" text-anchor="middle" font-size="13" font-weight="600">Defender for</text><text x="400" y="122" text-anchor="middle" font-size="13" font-weight="600">Cloud Apps</text>
<text x="400" y="312" text-anchor="middle" font-size="11" class="m mu">session policy</text>
<text x="670" y="60" text-anchor="middle" font-size="15" fill="#ea580c">privé-laptop, niet compliant</text>
<rect x="560" y="78" width="220" height="250" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
<g class="r1"><g transform="translate(600 120)">${scDoc('', '#1e3a8a')}</g><text x="625" y="125" font-size="13">Projectplan.docx</text></g>
<g class="r2"><g transform="translate(600 205)">${scLock('')}</g><text x="625" y="200" font-size="13">Klantlijst.xlsx</text><text x="625" y="218" font-size="11" fill="#ea580c" font-weight="600">Vertrouwelijk, versleuteld</text></g>
<g class="r3"><g transform="translate(600 290)">${scTxt('')}</g><text x="625" y="285" font-size="13">Fusie.docx.txt</text><text x="625" y="303" font-size="11" fill="#dc2626" font-weight="600">download restricted</text></g>
<g class="m1">${scDoc('', '#1e3a8a')}</g><g class="m2">${scDoc('', '#64748b')}</g><g class="m2b">${scLock('')}</g><g class="m3">${scDoc('', '#dc2626')}</g><g class="m3b">${scTxt('')}</g>
<text class="a1" x="400" y="370" text-anchor="middle" font-size="16" fill="#1e40af" font-weight="600">Audit: de download gaat door</text>
<text class="a2" x="400" y="370" text-anchor="middle" font-size="16" fill="#ea580c" font-weight="600">Protect: label en encryptie bij de download</text>
<text class="a3" x="400" y="370" text-anchor="middle" font-size="16" fill="#dc2626" font-weight="600">Block: de gebruiker krijgt een tekstbestand</text>
</svg>`
};

/* 43 · Versleutelde bestanden die de session policy niet kan lezen */
const ngPill = (cls, c, name, lock) => `<g class="${cls}"><rect x="-64" y="-17" width="128" height="34" rx="17" fill="${c}"/><text x="${lock ? -8 : 0}" y="5" text-anchor="middle" font-size="13" font-weight="600" style="fill:#ffffff">${name}</text>${lock ? '<rect x="36" y="-2" width="12" height="9" rx="2" fill="#ffffff"/><path d="M38.5 -2 v-4 a3.5 3.5 0 0 1 7 0 v4" fill="none" stroke="#ffffff" stroke-width="2"/>' : ''}</g>`;
const ngOk = (cls, y) => `<g class="${cls}"><circle cx="770" cy="${y}" r="12" fill="#1e40af"/><path d="M764 ${y} l4 4 l8 -9" fill="none" stroke="#ffffff" stroke-width="3"/></g>`;
const ngWarn = (cls, y) => `<g class="${cls}"><path d="M770 ${y - 13} L783 ${y + 10} H757 Z" fill="#f97316"/><rect x="768.5" y="${y - 5}" width="3" height="8" fill="#ffffff"/><rect x="768.5" y="${y + 5}" width="3" height="3" fill="#ffffff"/></g>`;
const ngNo = (cls, y) => `<g class="${cls}"><circle cx="318" cy="${y}" r="12" fill="#dc2626"/><path d="M313 ${y - 5} l10 10 M323 ${y - 5} l-10 10" stroke="#ffffff" stroke-width="3"/></g>`;
A.nietgescand = {
  caption: 'De policy moet alleen Strikt vertrouwelijk tegenhouden, maar het label van een versleuteld bestand is niet te lezen. Dan beslist één vinkje: uit laat elk versleuteld bestand door, aan blokkeert ze allemaal.',
  css: `
.ngs .pa{animation:ngpa 14s linear infinite}.ngs .pb{animation:ngpb 14s linear infinite}.ngs .pc{animation:ngpc 14s linear infinite}
.ngs .qa{animation:ngqa 14s linear infinite}.ngs .qb{animation:ngqb 14s linear infinite}.ngs .qc{animation:ngqc 14s linear infinite}
.ngs .o1{animation:ngo1 14s infinite}.ngs .o2{animation:ngo2 14s infinite}.ngs .w1{animation:ngw1 14s infinite}
.ngs .o3{animation:ngo3 14s infinite}.ngs .x1{animation:ngx1 14s infinite}.ngs .x2{animation:ngx2 14s infinite}
.ngs .knob{animation:ngknob 14s infinite}.ngs .trk{animation:ngtrk 14s infinite}
.ngs .k1{animation:ngk1 14s infinite}.ngs .k2{animation:ngk2 14s infinite}.ngs .u1{animation:ngu1 14s infinite}.ngs .u2{animation:ngu2 14s infinite}
@keyframes ngpa{0%,2%{transform:translate(110px,130px);opacity:0}3%{opacity:1}13%,44%{transform:translate(680px,130px);opacity:1}46%,100%{transform:translate(680px,130px);opacity:0}}
@keyframes ngpb{0%,12%{transform:translate(110px,205px);opacity:0}13%{transform:translate(110px,205px);opacity:1}23%,44%{transform:translate(680px,205px);opacity:1}46%,100%{transform:translate(680px,205px);opacity:0}}
@keyframes ngpc{0%,22%{transform:translate(110px,280px);opacity:0}23%{transform:translate(110px,280px);opacity:1}33%,44%{transform:translate(680px,280px);opacity:1}46%,100%{transform:translate(680px,280px);opacity:0}}
@keyframes ngqa{0%,51%{transform:translate(110px,130px);opacity:0}52%{transform:translate(110px,130px);opacity:1}62%,94%{transform:translate(680px,130px);opacity:1}97%,100%{transform:translate(680px,130px);opacity:0}}
@keyframes ngqb{0%,61%{transform:translate(110px,205px);opacity:0}62%{transform:translate(110px,205px);opacity:1}67%,94%{transform:translate(236px,205px);opacity:1}97%,100%{transform:translate(236px,205px);opacity:0}}
@keyframes ngqc{0%,69%{transform:translate(110px,280px);opacity:0}70%{transform:translate(110px,280px);opacity:1}75%,94%{transform:translate(236px,280px);opacity:1}97%,100%{transform:translate(236px,280px);opacity:0}}
@keyframes ngo1{0%,12%{opacity:0}14%,44%{opacity:1}46%,100%{opacity:0}}
@keyframes ngo2{0%,22%{opacity:0}24%,44%{opacity:1}46%,100%{opacity:0}}
@keyframes ngw1{0%,32%{opacity:0}34%,44%{opacity:1}46%,100%{opacity:0}}
@keyframes ngo3{0%,61%{opacity:0}63%,94%{opacity:1}97%,100%{opacity:0}}
@keyframes ngx1{0%,66%{opacity:0}68%,94%{opacity:1}97%,100%{opacity:0}}
@keyframes ngx2{0%,74%{opacity:0}76%,94%{opacity:1}97%,100%{opacity:0}}
@keyframes ngknob{0%,47%{transform:translateX(0)}50%,96%{transform:translateX(22px)}99%,100%{transform:translateX(0)}}
@keyframes ngtrk{0%,47%{fill:#cbd5e1}50%,96%{fill:#1e40af}99%,100%{fill:#cbd5e1}}
@keyframes ngk1{0%,47%{opacity:1}49%,97%{opacity:0}100%{opacity:1}}
@keyframes ngk2{0%,48%{opacity:0}50%,96%{opacity:1}98%,100%{opacity:0}}
@keyframes ngu1{0%,33%{opacity:0}35%,45%{opacity:1}47%,100%{opacity:0}}
@keyframes ngu2{0%,75%{opacity:0}77%,94%{opacity:1}97%,100%{opacity:0}}`,
  svg: `<svg class="ngs" viewBox="0 0 800 400" role="img" aria-label="Een session policy die alleen Strikt vertrouwelijk moet blokkeren kan het label van versleutelde bestanden niet lezen. Met de instelling uit gaan alle versleutelde bestanden door, met de instelling aan worden ze allemaal geblokkeerd">
<text x="330" y="40" text-anchor="end" font-size="13" class="mu">Always apply the selected action</text><text x="330" y="58" text-anchor="end" font-size="13" class="mu">even if the data cannot be scanned</text>
<rect class="trk" x="346" y="34" width="48" height="26" rx="13" fill="#cbd5e1"/><circle class="knob" cx="359" cy="47" r="10" fill="#ffffff"/>
<text class="k1" x="404" y="52" font-size="14" font-weight="600" fill="#64748b">uit</text><text class="k2" x="404" y="52" font-size="14" font-weight="600" fill="#1e40af">aan</text>
${ngPill('pa', '#1e3a8a', 'Projectplan', 0)}${ngPill('pb', '#f97316', 'Offerte', 1)}${ngPill('pc', '#dc2626', 'Fusie', 1)}
${ngPill('qa', '#1e3a8a', 'Projectplan', 0)}${ngPill('qb', '#f97316', 'Offerte', 1)}${ngPill('qc', '#dc2626', 'Fusie', 1)}
<rect x="340" y="92" width="120" height="226" rx="10" fill="#f8fafc" stroke="#1e40af" stroke-width="3"/>
<text x="400" y="186" text-anchor="middle" font-size="12" class="mu">session policy</text>
<text x="400" y="206" text-anchor="middle" font-size="13" font-weight="600">Block bij</text><text x="400" y="224" text-anchor="middle" font-size="13" font-weight="600" fill="#dc2626">Strikt</text><text x="400" y="240" text-anchor="middle" font-size="13" font-weight="600" fill="#dc2626">vertrouwelijk</text>
<text x="110" y="86" text-anchor="middle" font-size="14" class="mu">SharePoint</text><text x="680" y="86" text-anchor="middle" font-size="14" class="mu">privé-laptop</text>
${ngOk('o1', 130)}${ngOk('o2', 205)}${ngWarn('w1', 280)}${ngOk('o3', 130)}${ngNo('x1', 205)}${ngNo('x2', 280)}
<text class="u1" x="400" y="362" text-anchor="middle" font-size="15" fill="#ea580c" font-weight="600">Uit: versleutelde bestanden gaan ongelezen door, ook Strikt vertrouwelijk</text>
<text class="u2" x="400" y="362" text-anchor="middle" font-size="15" fill="#dc2626" font-weight="600">Aan: elk versleuteld bestand wordt geblokkeerd, ook Vertrouwelijk</text>
<rect x="60" y="380" width="10" height="10" rx="2" fill="#1e3a8a"/><text x="76" y="389" font-size="11" class="mu">Algemeen</text>
<rect x="150" y="380" width="10" height="10" rx="2" fill="#f97316"/><text x="166" y="389" font-size="11" class="mu">Vertrouwelijk</text>
<rect x="260" y="380" width="10" height="10" rx="2" fill="#dc2626"/><text x="276" y="389" font-size="11" class="mu">Strikt vertrouwelijk</text>
<text x="420" y="389" font-size="11" class="mu">slotje: versleuteld, co-authoring aan</text>
</svg>`
};

/* 44 · Default label van de bibliotheek: nieuwe bestanden direct, bestaande via de auto-labeling policy */
const bdTile = (x, y, cls, badgeCls) => `<g transform="translate(${x} ${y})"><g class="${cls}"><path d="M-16 -22 h22 l10 10 v34 h-32z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M6 -22 v10 h10" fill="none" stroke="#cbd5e1" stroke-width="2"/></g><rect class="${badgeCls}" x="-20" y="16" width="40" height="10" rx="5" fill="#f97316"/></g>`;
const bdCols = [0, 1, 2, 3, 4, 5];
A.bibliotheekdefault = {
  caption: 'Het default label van de bibliotheek raakt alleen nieuwe en bewerkte bestanden. De oude bestanden bleven ongelabeld, tot de auto-labeling policy er als aparte ronde doorheen loopt.',
  css: `
.bdf .nw{animation:bdnw 14s infinite}.bdf .nb{animation:bdnb 14s infinite}
.bdf .sw{animation:bdsw 14s linear infinite}
${bdCols.map(c => `.bdf .e${c}{animation:bde${c} 14s infinite}
@keyframes bde${c}{0%,${(40 + (c + 0.5) * 6.5).toFixed(1)}%{opacity:0}${(42 + (c + 0.5) * 6.5).toFixed(1)}%,94%{opacity:1}98%,100%{opacity:0}}`).join('\n')}
.bdf .s1{animation:bds1 14s infinite}.bdf .s2{animation:bds2 14s infinite}
@keyframes bdnw{0%,6%{opacity:0;transform:translateY(-30px)}12%,94%{opacity:1;transform:translateY(0)}98%,100%{opacity:0}}
@keyframes bdnb{0%,16%{opacity:0}20%,94%{opacity:1}98%,100%{opacity:0}}
@keyframes bdsw{0%,38%{transform:translateX(0);opacity:0}40%{opacity:1}82%{transform:translateX(430px);opacity:1}84%,100%{transform:translateX(430px);opacity:0}}
@keyframes bds1{0%,34%{opacity:1}37%,97%{opacity:0}100%{opacity:1}}
@keyframes bds2{0%,35%{opacity:0}38%,95%{opacity:1}98%,100%{opacity:0}}`,
  svg: `<svg class="bdf" viewBox="0 0 800 400" role="img" aria-label="Een documentbibliotheek met default label Vertrouwelijk. Nieuwe bestanden krijgen het label direct, de bestaande bestanden pas als de auto-labeling policy erdoorheen loopt">
<rect x="40" y="56" width="480" height="300" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>
<text x="60" y="84" font-size="15">Documentbibliotheek HR</text>
<text x="500" y="84" text-anchor="end" font-size="12" class="mu">default label</text>
<rect x="430" y="92" width="74" height="18" rx="9" fill="#f97316"/><text x="467" y="105" text-anchor="middle" font-size="10" font-weight="600" style="fill:#ffffff">Vertrouwelijk</text>
<text x="60" y="126" font-size="12" class="mu">bestaande bestanden</text>
${[160, 228].map(y => bdCols.map(c => bdTile(95 + c * 70, y, '', 'e' + c)).join('')).join('')}
<line x1="60" y1="270" x2="500" y2="270" stroke="#e2e8f0" stroke-width="2"/>
<text x="60" y="292" font-size="12" class="mu">nieuw en bewerkt</text>
${[0, 1, 2].map(c => bdTile(95 + c * 70, 322, 'nw', 'nb')).join('')}
<rect class="sw" x="60" y="132" width="6" height="128" rx="3" fill="#1e40af"/>
<g class="s1"><text x="560" y="170" font-size="17" fill="#ea580c" font-weight="600">Default label</text><text x="560" y="196" font-size="14">nieuwe en bewerkte</text><text x="560" y="216" font-size="14">bestanden krijgen het label</text><text x="560" y="250" font-size="14" class="mu">de oude bestanden</text><text x="560" y="270" font-size="14" class="mu">blijven ongelabeld</text></g>
<g class="s2"><text x="560" y="170" font-size="17" fill="#1e40af" font-weight="600">Auto-labeling policy</text><text x="560" y="196" font-size="14">past hetzelfde label toe</text><text x="560" y="216" font-size="14">op bestaande bestanden</text><text x="560" y="250" font-size="14" class="mu">zonder naar de inhoud</text><text x="560" y="270" font-size="14" class="mu">te kijken</text></g>
</svg>`
};

/* 44 · Welke bestaande labels blijven staan */
const lvTag = (x, y, c, t, cls) => `<g class="${cls || ''}"><rect x="${x}" y="${y}" width="150" height="24" rx="12" fill="${c}"/><text x="${x + 75}" y="${y + 16}" text-anchor="middle" font-size="12" font-weight="600" style="fill:#ffffff">${t}</text></g>`;
const LV = [
  [100, 'Notulen.docx', 'geen label', null, 'krijgt het label', '#1e40af', 'swap'],
  [175, 'Rooster.xlsx', 'automatisch', ['#1e3a8a', 'Algemeen'], 'lager en automatisch: vervangen', '#1e40af', 'swap'],
  [250, 'Memo.docx', 'handmatig', ['#1e3a8a', 'Algemeen'], 'handmatig: blijft staan', '#64748b', 'keep'],
  [325, 'Fusie.docx', 'automatisch', ['#dc2626', 'Strikt vertrouwelijk'], 'hoger: blijft staan', '#64748b', 'keep'],
];
A.labelvoorrang = {
  caption: 'De policy legt het label van de bibliotheek over de bestaande bestanden, met de gewone voorrangsregels. Een ongelabeld bestand en een lager automatisch label krijgen het nieuwe label. Een handmatig label en een hoger label blijven staan.',
  css: `
.lvr .scan{animation:lvsc 12s linear infinite}
${LV.map((r, i) => { const t = 14 + i * 16; return `.lvr .o${i}{animation:lvo${i} 12s infinite}.lvr .n${i}{animation:lvn${i} 12s infinite}.lvr .r${i}{animation:lvr${i} 12s infinite}
@keyframes lvo${i}{0%,${t}%{opacity:1}${t + 3}%,95%{opacity:${r[6] === 'swap' ? 0 : 1}}100%{opacity:1}}
@keyframes lvn${i}{0%,${t}%{opacity:0}${t + 3}%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes lvr${i}{0%,${t + 1}%{opacity:0}${t + 4}%,95%{opacity:1}99%,100%{opacity:0}}`; }).join('\n')}
@keyframes lvsc{0%{transform:translateY(0);opacity:0}4%{opacity:1}76%{transform:translateY(300px);opacity:1}80%,100%{transform:translateY(300px);opacity:0}}`,
  svg: `<svg class="lvr" viewBox="0 0 800 400" role="img" aria-label="Vier bestaande bestanden in een bibliotheek met default label Vertrouwelijk. Een ongelabeld bestand en een bestand met een lager automatisch label krijgen Vertrouwelijk, een handmatig label en een hoger label blijven staan">
<text x="40" y="44" font-size="15">Bibliotheek met default label</text>
<rect x="262" y="30" width="96" height="20" rx="10" fill="#f97316"/><text x="310" y="44" text-anchor="middle" font-size="11" font-weight="600" style="fill:#ffffff">Vertrouwelijk</text>
${LV.map(([y, name, how, old, res, rc], i) => `<rect x="40" y="${y - 28}" width="460" height="56" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
<text x="60" y="${y - 3}" font-size="14">${name}</text><text x="60" y="${y + 17}" font-size="12" class="mu">${how}</text>
${old ? lvTag(320, y - 12, old[0], old[1], 'o' + i) : `<g class="o${i}"><rect x="320" y="${y - 12}" width="150" height="24" rx="12" fill="none" stroke="#cbd5e1" stroke-dasharray="4 4"/><text x="395" y="${y + 4}" text-anchor="middle" font-size="12" class="mu">geen label</text></g>`}
${LV[i][6] === 'swap' ? lvTag(320, y - 12, '#f97316', 'Vertrouwelijk', 'n' + i) : ''}
<text class="r${i}" x="520" y="${y + 5}" font-size="14" fill="${rc}" font-weight="600">${res}</text>`).join('\n')}
<g class="scan"><rect x="36" y="60" width="468" height="4" rx="2" fill="#f97316"/></g>
</svg>`
};

/* 44 · Eén policy, tien sites per batch */
const sbRow = (r) => { let s = ''; for (let c = 0; c < 10; c++) { s += `<rect x="${360 + c * 38}" y="${118 + r * 80}" width="30" height="30" rx="5" fill="#e2e8f0"/>`; } return s; };
const sbFill = (r) => { let s = ''; for (let c = 0; c < 10; c++) { s += `<rect x="${360 + c * 38}" y="${118 + r * 80}" width="30" height="30" rx="5" fill="#1e40af"/>`; } return `<g class="f${r}">${s}</g>`; };
A.sitebatches = {
  caption: 'Op het moment van schrijven mag er één policy van dit type in de tenant staan, met maximaal tien sites. Meer sites betekent werken in batches: tien sites labelen, het resultaat bekijken en dan de selectie vervangen door de volgende tien.',
  css: `
.stb .rd{transform-box:fill-box;transform-origin:center;animation:sbrd 16s infinite}
${[0, 1, 2].map(r => { const a = 14 + r * 28; return `.stb .fr${r}{animation:sbfr${r} 16s infinite}.stb .f${r}{animation:sbf${r} 16s linear infinite}.stb .b${r}{animation:sbb${r} 16s infinite}
@keyframes sbfr${r}{0%,${a - 2}%{opacity:0}${a}%,${a + 24}%{opacity:1}${a + 26}%,100%{opacity:0}}
@keyframes sbf${r}{0%,${a + 2}%{clip-path:inset(0 100% 0 0)}${a + 20}%,95%{clip-path:inset(0 0 0 0)}99%,100%{clip-path:inset(0 100% 0 0)}}
@keyframes sbb${r}{0%,${a - 2}%{opacity:0}${a}%,${a + 25}%{opacity:1}${a + 27}%,100%{opacity:0}}`; }).join('\n')}
@keyframes sbrd{0%,4%{opacity:0;transform:scale(.2)}9%,95%{opacity:1;transform:scale(1)}99%,100%{opacity:0}}`,
  svg: `<svg class="stb" viewBox="0 0 800 400" role="img" aria-label="Een auto-labeling policy met de optie default label van de bibliotheek. Dertig sites worden in drie batches van tien gelabeld">
<rect x="40" y="60" width="270" height="280" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
<rect x="40" y="60" width="270" height="44" rx="10" fill="#f8fafc"/><text x="60" y="88" font-size="14" font-weight="600">Nieuwe auto-labeling policy</text>
<text x="60" y="134" font-size="12" class="mu">Hoe bepaalt de policy het label?</text>
<circle cx="70" cy="162" r="8" fill="none" stroke="#94a3b8" stroke-width="2"/><text x="88" y="167" font-size="13">op basis van inhoud</text>
<circle cx="70" cy="194" r="8" fill="none" stroke="#1e40af" stroke-width="2"/><circle class="rd" cx="70" cy="194" r="4" fill="#1e40af"/><text x="88" y="199" font-size="13">default label van de</text><text x="88" y="215" font-size="13">bibliotheek</text>
<text x="60" y="256" font-size="12" class="mu">Locaties</text>
<text x="60" y="278" font-size="13">SharePoint-sites</text><text x="290" y="278" text-anchor="end" font-size="13" fill="#1e40af" font-weight="600">max. 10</text>
<text x="60" y="300" font-size="13" class="mu">OneDrive</text><text x="290" y="300" text-anchor="end" font-size="13" class="mu">niet beschikbaar</text>
<text x="60" y="322" font-size="13" class="mu">admin units</text><text x="290" y="322" text-anchor="end" font-size="13" class="mu">niet beschikbaar</text>
${[0, 1, 2].map(r => `<text x="360" y="${108 + r * 80}" font-size="12" class="mu">sites ${r * 10 + 1} tot en met ${r * 10 + 10}</text>${sbRow(r)}<rect class="fr${r}" x="350" y="${110 + r * 80}" width="390" height="46" rx="8" fill="none" stroke="#f97316" stroke-width="2.5"/>${sbFill(r)}`).join('\n')}
${[0, 1, 2].map(r => `<text class="b${r}" x="740" y="${108 + r * 80}" text-anchor="end" font-size="12" fill="#ea580c" font-weight="600">batch ${r + 1} van 3 in de policy</text>`).join('')}
<text x="545" y="372" text-anchor="middle" font-size="13" class="mu">na elke batch: resultaat bekijken, selectie vervangen</text>
</svg>`
};

/* 45 · Agent 365: wat in de basis zit en wat de licentie toevoegt */
const a3Tile = (x, y, w, t, cls, c, bg) => `<g class="${cls}"><rect x="${x}" y="${y}" width="${w}" height="40" rx="8" fill="${bg}" stroke="${c}" stroke-width="2"/><text x="${x + w / 2}" y="${y + 25}" text-anchor="middle" font-size="${w < 150 ? 12 : 13}" fill="${c}" font-weight="600">${t}</text></g>`;
const A3B = ['Agent ID', 'Registry', 'Tools registry', 'Blokkeren', 'Audit en eDiscovery'];
const A3P = ['Conditional Access', 'Access packages', 'Policy templates', 'DLP en labels', 'Insider Risk', 'Defender-detectie'];
A.agent365lagen = {
  caption: 'De basis van Agent 365 zit in je Microsoft-abonnement: zien welke agents er zijn en ze met de hand blokkeren of een eigenaar geven. Wat automatisch afdwingt, zoals Conditional Access, DLP en detectie in Defender, zit in de laag die de licentie vraagt.',
  css: `
${A3B.map((_, i) => `.a3l .b${i}{animation:a3b${i} 14s infinite}
@keyframes a3b${i}{0%,${2 + i * 3}%{opacity:0;transform:translateY(12px)}${6 + i * 3}%,95%{opacity:1;transform:translateY(0)}99%,100%{opacity:0}}`).join('\n')}
${A3P.map((_, i) => `.a3l .p${i}{animation:a3p${i} 14s infinite}
@keyframes a3p${i}{0%,${40 + i * 4}%{opacity:0;transform:translateY(-14px)}${45 + i * 4}%,95%{opacity:1;transform:translateY(0)}99%,100%{opacity:0}}`).join('\n')}
.a3l .tb{animation:a3tb 14s infinite}.a3l .tp{animation:a3tp 14s infinite}.a3l .fl{animation:a3fl 14s infinite}
@keyframes a3tb{0%,1%{opacity:0}4%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes a3tp{0%,36%{opacity:0}40%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes a3fl{0%,36%{opacity:0}40%,95%{opacity:1}99%,100%{opacity:0}}`,
  svg: `<svg class="a3l" viewBox="0 0 800 400" role="img" aria-label="Twee lagen van Agent 365. De basislaag met Agent ID, registry, tools registry, blokkeren en audit zit bij het abonnement. De bovenste laag met Conditional Access, access packages, policy templates, DLP, Insider Risk en Defender-detectie vraagt de licentie">
<g class="fl"><rect x="40" y="70" width="720" height="150" rx="12" fill="#fff7ed" stroke="#f97316" stroke-width="2" stroke-dasharray="6 5"/></g>
<g class="tp"><text x="60" y="98" font-size="15" fill="#ea580c" font-weight="600">Afdwingen</text><text x="740" y="98" text-anchor="end" font-size="13" fill="#ea580c">vraagt de Agent 365-licentie of E7</text></g>
${A3P.map((t, i) => a3Tile(60 + (i % 3) * 230, 112 + Math.floor(i / 3) * 52, 216, t, 'p' + i, '#ea580c', '#ffffff')).join('')}
<rect x="40" y="240" width="720" height="128" rx="12" fill="#eff6ff" stroke="#1e40af" stroke-width="2"/>
<g class="tb"><text x="60" y="268" font-size="15" fill="#1e40af" font-weight="600">Zien en met de hand ingrijpen</text><text x="740" y="268" text-anchor="end" font-size="13" fill="#1e40af">zit bij je Microsoft-abonnement</text></g>
${A3B.map((t, i) => a3Tile(58 + i * 137, 296, 131, t, 'b' + i, '#1e40af', '#ffffff')).join('')}
</svg>`
};

/* 45 · De registry: alle bronnen op één lijst, en wat je met een rij doet */
const a3Src = (y, t, cls) => `<g class="${cls}"><rect x="40" y="${y - 20}" width="190" height="40" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><text x="135" y="${y + 5}" text-anchor="middle" font-size="13">${t}</text></g>`;
const A3S = [[90, 'Copilot Studio'], [150, 'Foundry'], [210, 'partneragent'], [270, 'ander cloudplatform'], [330, 'Windows-endpoint']];
const a3Row = (y, name, cls) => `<g class="${cls}"><rect x="420" y="${y - 18}" width="340" height="36" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/><text x="436" y="${y + 5}" font-size="13">${name}</text></g>`;
A.agentregistry = {
  caption: 'De registry zet agents uit verschillende bronnen op één lijst, ook agents van andere platforms en agents die Defender op endpoints vindt. Per rij zie je eigenaar en risico, en kun je een nieuwe eigenaar toewijzen of de agent blokkeren.',
  css: `
${A3S.map((_, i) => `.a3r .s${i}{animation:a3s${i} 14s infinite}.a3r .d${i}{animation:a3d${i} 14s linear infinite}.a3r .r${i}{animation:a3r${i} 14s infinite}
@keyframes a3s${i}{0%,${1 + i * 5}%{opacity:0}${4 + i * 5}%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes a3d${i}{0%,${4 + i * 5}%{transform:translate(230px,${A3S[i][0]}px);opacity:0}${5 + i * 5}%{opacity:1}${12 + i * 5}%{transform:translate(420px,${88 + i * 52}px);opacity:1}${13 + i * 5}%,100%{transform:translate(420px,${88 + i * 52}px);opacity:0}}
@keyframes a3r${i}{0%,${11 + i * 5}%{opacity:0}${13 + i * 5}%,95%{opacity:1}99%,100%{opacity:0}}`).join('\n')}
.a3r .ow{animation:a3ow 14s infinite}.a3r .ow2{animation:a3ow2 14s infinite}.a3r .bl{animation:a3bl 14s infinite}.a3r .bk{animation:a3bk 14s infinite}
.a3r .rw4{animation:a3rw4 14s infinite}
@keyframes a3ow{0%,44%{opacity:0}47%,64%{opacity:1}67%,100%{opacity:0}}
@keyframes a3ow2{0%,64%{opacity:0}67%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes a3bl{0%,52%{opacity:0}55%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes a3bk{0%,72%{opacity:0}75%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes a3rw4{0%,72%{opacity:1}75%,95%{opacity:.45}100%{opacity:1}}`,
  svg: `<svg class="a3r" viewBox="0 0 800 400" role="img" aria-label="Agents uit Copilot Studio, Foundry, een partner, een ander cloudplatform en een Windows-endpoint komen samen in de registry. Een agent zonder eigenaar krijgt een nieuwe eigenaar, een risicovolle agent wordt geblokkeerd">
<text x="135" y="50" text-anchor="middle" font-size="14" class="mu">bronnen</text>
<text x="590" y="50" text-anchor="middle" font-size="14" class="mu">agent registry in het Microsoft 365 admin center</text>
${A3S.map(([y, t], i) => a3Src(y, t, 's' + i)).join('')}
<text x="135" y="372" text-anchor="middle" font-size="11" class="mu">gevonden door Defender</text>
${['Offerte-assistent', 'Contractcheck', 'Planner van partner', 'Agent op andere cloud', 'Lokale agent op laptop'].map((n, i) => a3Row(88 + i * 52, n, 'r' + i + (i === 4 ? ' rw4' : ''))).join('')}
${A3S.map((_, i) => `<circle class="d${i}" r="7" fill="#1e40af"/>`).join('')}
<g class="ow"><rect x="640" y="128" width="110" height="22" rx="11" fill="#f97316"/><text x="695" y="143" text-anchor="middle" font-size="11" font-weight="600" style="fill:#ffffff">geen eigenaar</text></g>
<g class="ow2"><rect x="640" y="128" width="110" height="22" rx="11" fill="#1e40af"/><text x="695" y="143" text-anchor="middle" font-size="11" font-weight="600" style="fill:#ffffff">nieuwe eigenaar</text></g>
<g class="bl"><rect x="640" y="284" width="110" height="22" rx="11" fill="#dc2626"/><text x="695" y="299" text-anchor="middle" font-size="11" font-weight="600" style="fill:#ffffff">risico</text></g>
<g class="bk"><rect x="640" y="284" width="110" height="22" rx="11" fill="#0f172a"/><text x="695" y="299" text-anchor="middle" font-size="11" font-weight="600" style="fill:#ffffff">geblokkeerd</text></g>
</svg>`
};

/* 45 · Conditional Access op alle gebruikers dekt de user accounts van agents niet */
const a3Person = (x, y) => `<g transform="translate(${x} ${y})"><circle cx="0" cy="-9" r="8" fill="#94a3b8"/><path d="M-13 14 q13 -20 26 0z" fill="#94a3b8"/></g>`;
const a3Agent = (x, y, cls) => `<g class="${cls}" transform="translate(${x} ${y})"><polygon points="0,-17 15,-8 15,8 0,17 -15,8 -15,-8" fill="#fff7ed" stroke="#f97316" stroke-width="2.5"/><circle cx="-5" cy="-1" r="2.2" fill="#f97316"/><circle cx="5" cy="-1" r="2.2" fill="#f97316"/></g>`;
A.agentscope = {
  caption: 'Een Conditional Access-policy op alle gebruikers geldt niet voor de user accounts van agents. Die neem je apart op, met de optie voor agent users. Op het moment van schrijven is die optie preview.',
  css: `
.a3s .ring{animation:a3ring 12s infinite}.a3s .g1{animation:a3g1 12s infinite}.a3s .ring2{animation:a3ring2 12s infinite}
.a3s .ag{animation:a3ag 12s infinite}.a3s .q1{animation:a3q1 12s infinite}.a3s .q2{animation:a3q2 12s infinite}
@keyframes a3ring{0%,4%{opacity:0;transform:scale(.8)}12%,95%{opacity:1;transform:scale(1)}99%,100%{opacity:0}}
@keyframes a3g1{0%,24%{opacity:0}30%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes a3ring2{0%,56%{opacity:0}64%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes a3ag{0%,16%{opacity:0}22%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes a3q1{0%,10%{opacity:0}14%,52%{opacity:1}56%,100%{opacity:0}}
@keyframes a3q2{0%,56%{opacity:0}60%,95%{opacity:1}99%,100%{opacity:0}}`,
  svg: `<svg class="a3s" viewBox="0 0 800 400" role="img" aria-label="Een Conditional Access-policy op alle gebruikers omvat de mensen, maar de user accounts van agents vallen erbuiten tot je ze apart opneemt">
<style>.a3s .ring,.a3s .ring2{transform-box:fill-box;transform-origin:center}</style>
<g class="ring"><ellipse cx="300" cy="210" rx="210" ry="130" fill="#eff6ff" stroke="#1e40af" stroke-width="3"/><text x="300" y="104" text-anchor="middle" font-size="14" fill="#1e40af" font-weight="600">Policy: All users</text></g>
${[[200, 170], [260, 170], [320, 170], [380, 170], [230, 230], [290, 230], [350, 230], [410, 230], [260, 290], [320, 290]].map(([x, y]) => a3Person(x, y)).join('')}
${[[620, 160], [680, 210], [620, 260]].map(([x, y], i) => a3Agent(x, y, 'ag')).join('')}
<text class="ag" x="650" y="320" text-anchor="middle" font-size="12" fill="#ea580c" font-weight="600">user accounts van agents</text>
<g class="g1"><text x="650" y="108" text-anchor="middle" font-size="13" fill="#dc2626" font-weight="600">vallen erbuiten</text></g>
<g class="ring2"><ellipse cx="650" cy="210" rx="92" ry="86" fill="none" stroke="#f97316" stroke-width="3" stroke-dasharray="7 5"/><text x="650" y="350" text-anchor="middle" font-size="13" fill="#ea580c" font-weight="600">Policy: All agent users (preview)</text></g>
<text class="q1" x="400" y="384" text-anchor="middle" font-size="15" fill="#dc2626" font-weight="600">De policy voor alle gebruikers raakt alleen de mensen</text>
<text class="q2" x="400" y="384" text-anchor="middle" font-size="15" fill="#ea580c" font-weight="600">Agent users neem je in een aparte policy op</text>
</svg>`
};

/* 46 · Maker-provided credentials tegenover end-user credentials */
const mcUser = (x, y, n) => `<g transform="translate(${x} ${y})"><circle cx="0" cy="-12" r="10" fill="#94a3b8"/><path d="M-16 16 q16 -24 32 0z" fill="#94a3b8"/><text x="0" y="36" text-anchor="middle" font-size="13">${n}</text></g>`;
A.makercreds = {
  caption: 'Met maker-provided credentials gebruikt de agent bij elke gebruiker de rechten van de maker, ook bij een gebruiker die zelf geen toegang heeft. Met end-user credentials meldt elke gebruiker zich met zijn eigen account aan en krijgt hij alleen wat hij zelf mag zien.',
  css: `
.mcr .ph1{animation:mcp1 14s infinite}.mcr .ph2{animation:mcp2 14s infinite}
.mcr .a1{animation:mca1 14s linear infinite}.mcr .a2{animation:mca2 14s linear infinite}
.mcr .b1{animation:mcb1 14s linear infinite}.mcr .b2{animation:mcb2 14s linear infinite}
.mcr .ok1{animation:mco1 14s infinite}.mcr .bad1{animation:mcx1 14s infinite}.mcr .ok2{animation:mco2 14s infinite}.mcr .no2{animation:mcn2 14s infinite}
@keyframes mcp1{0%,46%{opacity:1}49%,98%{opacity:0}100%{opacity:1}}
@keyframes mcp2{0%,48%{opacity:0}51%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes mca1{0%,4%{transform:translate(150px,140px);opacity:0}6%{opacity:1}20%{transform:translate(610px,200px);opacity:1}22%,100%{transform:translate(610px,200px);opacity:0}}
@keyframes mca2{0%,14%{transform:translate(150px,270px);opacity:0}16%{opacity:1}30%{transform:translate(610px,200px);opacity:1}32%,100%{transform:translate(610px,200px);opacity:0}}
@keyframes mcb1{0%,54%{transform:translate(150px,140px);opacity:0}56%{opacity:1}70%{transform:translate(610px,200px);opacity:1}72%,100%{transform:translate(610px,200px);opacity:0}}
@keyframes mcb2{0%,64%{transform:translate(150px,270px);opacity:0}66%{opacity:1}76%,80%{transform:translate(470px,250px);opacity:1}84%,100%{transform:translate(470px,250px);opacity:0}}
@keyframes mco1{0%,20%{opacity:0}22%,46%{opacity:1}49%,100%{opacity:0}}
@keyframes mcx1{0%,30%{opacity:0}32%,46%{opacity:1}49%,100%{opacity:0}}
@keyframes mco2{0%,70%{opacity:0}72%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes mcn2{0%,79%{opacity:0}81%,95%{opacity:1}99%,100%{opacity:0}}`,
  svg: `<svg class="mcr" viewBox="0 0 800 400" role="img" aria-label="Twee gebruikers vragen een agent om HR-gegevens. Met maker-provided credentials krijgen ze allebei toegang via de rechten van de maker. Met end-user credentials krijgt alleen de gebruiker met eigen rechten toegang">
<text class="ph1" x="400" y="42" text-anchor="middle" font-size="16" fill="#dc2626" font-weight="600">Maker-provided credentials: iedereen werkt met de rechten van de maker</text>
<text class="ph2" x="400" y="42" text-anchor="middle" font-size="16" fill="#1e40af" font-weight="600">End-user credentials: iedereen werkt met zijn eigen rechten</text>
${mcUser(100, 140, 'HR-adviseur')}${mcUser(100, 270, 'stagiair')}
<rect x="300" y="160" width="140" height="80" rx="14" fill="#f8fafc" stroke="#1e40af" stroke-width="2"/><text x="370" y="196" text-anchor="middle" font-size="15">Agent</text><text x="370" y="218" text-anchor="middle" font-size="12" class="mu">Copilot Studio</text>
<g class="ph1"><rect x="304" y="252" width="132" height="26" rx="13" fill="#dc2626"/><text x="370" y="270" text-anchor="middle" font-size="12" font-weight="600" style="fill:#ffffff">sleutel van maker</text></g>
<rect x="610" y="150" width="150" height="100" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><text x="685" y="192" text-anchor="middle" font-size="15">HR-systeem</text><text x="685" y="214" text-anchor="middle" font-size="12" class="mu">via connector</text>
<path d="M150 140 L300 190 M150 270 L300 210 M440 200 H610" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="6 6"/>
<circle class="a1" r="8" fill="#dc2626"/><circle class="a2" r="8" fill="#dc2626"/><circle class="b1" r="8" fill="#1e40af"/><circle class="b2" r="8" fill="#1e40af"/>
<g class="ok1"><text x="685" y="290" text-anchor="middle" font-size="13" fill="#dc2626" font-weight="600">HR-adviseur: toegang</text></g>
<g class="bad1"><text x="685" y="312" text-anchor="middle" font-size="13" fill="#dc2626" font-weight="600">stagiair: ook toegang</text></g>
<g class="ok2"><text x="685" y="290" text-anchor="middle" font-size="13" fill="#1e40af" font-weight="600">HR-adviseur: toegang</text></g>
<g class="no2"><circle cx="490" cy="250" r="13" fill="#dc2626"/><path d="M484 244 l12 12 M496 244 l-12 12" stroke="#ffffff" stroke-width="3"/><text x="685" y="312" text-anchor="middle" font-size="13" fill="#64748b" font-weight="600">stagiair: geen eigen rechten</text></g>
</svg>`
};

/* 46 · Drie keuzes van de maker: de scan waarschuwt, de admin zet vast */
const dsRow = (y, t, i) => `<rect x="40" y="${y - 24}" width="240" height="48" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/><text x="56" y="${y + 5}" font-size="13">${t}</text>
<g class="w${i}"><rect x="320" y="${y - 16}" width="180" height="32" rx="16" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/><text x="410" y="${y + 5}" text-anchor="middle" font-size="12" fill="#b45309" font-weight="600">scan: waarschuwing</text></g>
<g class="l${i}"><rect x="540" y="${y - 16}" width="220" height="32" rx="16" fill="#1e40af"/><rect x="556" y="${y - 3}" width="12" height="9" rx="2" fill="#ffffff"/><path d="M558.5 ${y - 3} v-4 a3.5 3.5 0 0 1 7 0 v4" fill="none" stroke="#ffffff" stroke-width="2"/><text x="660" y="${y + 5}" text-anchor="middle" font-size="12" font-weight="600" style="fill:#ffffff">vastgezet door de admin</text></g>`;
const DS = ['No authentication', 'Maker-provided credentials', 'Delen met iedereen'];
A.driekeuzes = {
  caption: 'De security scan van Copilot Studio waarschuwt de maker bij drie riskante keuzes, maar het publiceren gaat gewoon door. Pas met de instellingen in het Power Platform admin center wordt een keuze echt geblokkeerd.',
  css: `
${DS.map((_, i) => `.dsk .w${i}{animation:dsw${i} 14s infinite}.dsk .l${i}{animation:dsl${i} 14s infinite}
@keyframes dsw${i}{0%,${4 + i * 6}%{opacity:0}${8 + i * 6}%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes dsl${i}{0%,${54 + i * 8}%{opacity:0;transform:translateX(20px)}${59 + i * 8}%,95%{opacity:1;transform:translateX(0)}99%,100%{opacity:0}}`).join('\n')}
.dsk .p1{animation:dsp1 14s infinite}.dsk .p2{animation:dsp2 14s infinite}
@keyframes dsp1{0%,26%{opacity:0}30%,50%{opacity:1}53%,100%{opacity:0}}
@keyframes dsp2{0%,78%{opacity:0}82%,95%{opacity:1}99%,100%{opacity:0}}`,
  svg: `<svg class="dsk" viewBox="0 0 800 400" role="img" aria-label="Drie keuzes van een maker leveren een waarschuwing van de security scan op, maar het publiceren gaat door. Daarna zet de admin alle drie vast en is publiceren geblokkeerd">
<text x="160" y="56" text-anchor="middle" font-size="14" class="mu">keuze van de maker</text><text x="410" y="56" text-anchor="middle" font-size="14" class="mu">Copilot Studio</text><text x="650" y="56" text-anchor="middle" font-size="14" class="mu">Power Platform admin center</text>
${DS.map((t, i) => dsRow(110 + i * 72, t, i)).join('')}
<g class="p1"><rect x="230" y="326" width="340" height="40" rx="20" fill="#fff7ed" stroke="#f97316" stroke-width="2"/><text x="400" y="351" text-anchor="middle" font-size="15" fill="#ea580c" font-weight="600">Publiceren: gaat door</text></g>
<g class="p2"><rect x="230" y="326" width="340" height="40" rx="20" fill="#eff6ff" stroke="#1e40af" stroke-width="2"/><text x="400" y="351" text-anchor="middle" font-size="15" fill="#1e40af" font-weight="600">Publiceren: geblokkeerd tot het klopt</text></g>
</svg>`
};

/* 46 · Sharing limits gelden alleen voor agents met authenticatie */
const dgP = (x, y, c, cls) => `<g class="${cls || ''}" transform="translate(${x} ${y})"><circle cx="0" cy="-7" r="6" fill="${c}"/><path d="M-10 10 q10 -15 20 0z" fill="${c}"/></g>`;
const dgGrid = (x0, n, cls, c) => { let s = ''; for (let i = 0; i < n; i++) s += dgP(x0 + (i % 6) * 34, 150 + Math.floor(i / 6) * 40, c, cls + ' g' + Math.floor(i / 6)); return s; };
A.deelgrens = {
  caption: 'Een sharing limit in een managed environment begrenst hoeveel mensen een agent mogen gebruiken. Volgens Microsoft gelden die limits alleen voor agents met authenticatie. Een agent zonder authenticatie is bereikbaar voor iedereen met de link.',
  css: `
.dgr .g0{animation:dgg0 12s infinite}.dgr .g1{animation:dgg1 12s infinite}.dgr .g2{animation:dgg2 12s infinite}.dgr .g3{animation:dgg3 12s infinite}.dgr .g4{animation:dgg4 12s infinite}
@keyframes dgg0{0%,4%{opacity:0}8%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes dgg1{0%,12%{opacity:0}16%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes dgg2{0%,20%{opacity:0}24%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes dgg3{0%,28%{opacity:0}32%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes dgg4{0%,36%{opacity:0}40%,95%{opacity:1}99%,100%{opacity:0}}
.dgr .stop{animation:dgst 12s infinite}.dgr .tx{animation:dgtx 12s infinite}
@keyframes dgst{0%,24%{opacity:0}28%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes dgtx{0%,40%{opacity:0}44%,95%{opacity:1}99%,100%{opacity:0}}`,
  svg: `<svg class="dgr" viewBox="0 0 800 400" role="img" aria-label="Een agent met authenticatie stopt bij de ingestelde limiet van gebruikers. Een agent zonder authenticatie heeft geen limiet en is voor iedereen met de link bereikbaar">
<rect x="40" y="60" width="340" height="280" rx="12" fill="#eff6ff" stroke="#1e40af" stroke-width="2"/>
<text x="60" y="92" font-size="15" fill="#1e40af" font-weight="600">Authenticate with Microsoft</text><text x="60" y="114" font-size="12" class="mu">sharing limit: 12 viewers</text>
${dgGrid(80, 12, 'a', '#1e40af')}
<g class="stop"><line x1="60" y1="238" x2="360" y2="238" stroke="#dc2626" stroke-width="3" stroke-dasharray="7 5"/><text x="210" y="266" text-anchor="middle" font-size="13" fill="#dc2626" font-weight="600">limiet bereikt, verder delen kan niet</text></g>
<rect x="420" y="60" width="340" height="280" rx="12" fill="#fff7ed" stroke="#f97316" stroke-width="2"/>
<text x="440" y="92" font-size="15" fill="#ea580c" font-weight="600">No authentication</text><text x="440" y="114" font-size="12" class="mu">sharing limit geldt niet</text>
${dgGrid(460, 30, 'b', '#f97316')}
<text class="tx" x="590" y="366" text-anchor="middle" font-size="13" fill="#ea580c" font-weight="600">iedereen met de link</text>
</svg>`
};

/* 47 · E7 bovenop E5: wat erbij komt en wat er al was */
const e7Blk = (x, y, w, h, t, sub, c, bg, cls) => `<g class="${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${bg}" stroke="${c}" stroke-width="2.5"/><text x="${x + w / 2}" y="${y + h / 2 - (sub ? 4 : -5)}" text-anchor="middle" font-size="15" fill="${c}" font-weight="600">${t}</text>${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 16}" text-anchor="middle" font-size="11" fill="${c}">${sub}</text>` : ''}</g>`;
const E7S = ['Private Access', 'Internet Access', 'ID Governance', 'Verified ID Face Check', 'ID Protection'];
A.e7stapel = {
  caption: 'E7 is E5 met Microsoft Copilot, Agent 365 en de Entra Suite erbovenop. Een deel van de Entra Suite had je met E5 al: ID Protection zit in Entra ID P2. Wat echt nieuw is, licht op.',
  css: `
.e7s .k0{animation:e7k0 14s infinite}.e7s .k1{animation:e7k1 14s infinite}.e7s .k2{animation:e7k2 14s infinite}.e7s .k3{animation:e7k3 14s infinite}
@keyframes e7k0{0%,2%{opacity:0}6%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes e7k1{0%,12%{opacity:0;transform:translateY(-30px)}18%,95%{opacity:1;transform:translateY(0)}99%,100%{opacity:0}}
@keyframes e7k2{0%,22%{opacity:0;transform:translateY(-30px)}28%,95%{opacity:1;transform:translateY(0)}99%,100%{opacity:0}}
@keyframes e7k3{0%,32%{opacity:0;transform:translateY(-30px)}38%,95%{opacity:1;transform:translateY(0)}99%,100%{opacity:0}}
.e7s .ov{animation:e7ov 14s infinite}.e7s .nw{animation:e7nw 14s infinite}.e7s .q1{animation:e7q1 14s infinite}.e7s .q2{animation:e7q2 14s infinite}
@keyframes e7ov{0%,52%{opacity:0}56%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes e7nw{0%,52%{stroke-width:2.5}56%,95%{stroke-width:4}99%,100%{stroke-width:2.5}}
@keyframes e7q1{0%,4%{opacity:0}8%,50%{opacity:1}54%,100%{opacity:0}}
@keyframes e7q2{0%,54%{opacity:0}58%,95%{opacity:1}99%,100%{opacity:0}}`,
  svg: `<svg class="e7s" viewBox="0 0 800 400" role="img" aria-label="Microsoft 365 E5 als basis, met daarop Microsoft Copilot, Agent 365 en de Entra Suite. ID Protection in de Entra Suite zat al in E5">
<text class="q1" x="400" y="38" text-anchor="middle" font-size="16" fill="#1e40af" font-weight="600">Microsoft 365 E7 = E5 + drie producten</text>
<text class="q2" x="400" y="38" text-anchor="middle" font-size="16" fill="#ea580c" font-weight="600">Wat echt nieuw is ten opzichte van E5</text>
${e7Blk(40, 300, 720, 70, 'Microsoft 365 E5', 'Entra ID P2 met ID Protection, Defender XDR, Purview, Security Copilot voor wie in aanmerking komt', '#1e40af', '#eff6ff', 'k0')}
${e7Blk(40, 200, 226, 84, 'Microsoft Copilot', 'met SharePoint Advanced Management', '#ea580c', '#fff7ed', 'k1 nw')}
${e7Blk(278, 200, 142, 84, 'Agent 365', 'premiumlaag voor agents', '#ea580c', '#fff7ed', 'k2 nw')}
<g class="k3"><rect x="432" y="70" width="328" height="214" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5"/><text x="596" y="98" text-anchor="middle" font-size="15" fill="#ea580c" font-weight="600">Microsoft Entra Suite</text>
${E7S.map((t, i) => `<g class="${i === 4 ? '' : 'nw'}"><rect x="452" y="${112 + i * 33}" width="288" height="26" rx="6" fill="#ffffff" stroke="#f97316" stroke-width="1.5"/><text x="466" y="${130 + i * 33}" font-size="13" fill="#9a3412">${t}</text></g>`).join('')}
<g class="ov"><rect x="452" y="244" width="288" height="26" rx="6" fill="#dbeafe" stroke="#1e40af" stroke-width="2"/><text x="466" y="262" font-size="13" fill="#1e40af">ID Protection</text><text x="726" y="262" text-anchor="end" font-size="12" fill="#1e40af" font-weight="600">al in E5 via P2</text></g></g>
</svg>`
};

/* 47 · Per gebruikersgroep tellen: losse add-ons of E7 */
const E7Q = ['Krijgt deze groep Copilot?', 'Werkt deze groep met agents op gevoelige data?', 'Vervangt Entra Internet en Private Access iets?'];
const e7Ans = (gi, qi, yes) => `<g class="a${gi}${qi}"><rect x="${470 + gi * 110}" y="${108 + qi * 70}" width="90" height="34" rx="17" fill="${yes ? '#1e40af' : '#e2e8f0'}"/><text x="${515 + gi * 110}" y="${130 + qi * 70}" text-anchor="middle" font-size="13" font-weight="600" ${yes ? 'style="fill:#ffffff"' : 'fill="#64748b"'}>${yes ? 'ja' : 'nee'}</text></g>`;
const E7G = [['Bestuur en staf', [1, 1, 1], 'E7'], ['Kenniswerkers', [1, 0, 1], 'E7 of E5 + 2 add-ons'], ['Ondersteuning', [0, 0, 0], 'E5']];
A.e7keuze = {
  caption: 'Tel per gebruikersgroep in plaats van per tenant. Waar alle drie de onderdelen van toepassing zijn, ligt E7 voor de hand. Waar er een of twee spelen, vergelijk je E7 met losse add-ons op E5.',
  css: `
${E7G.map((g, gi) => g[1].map((_, qi) => { const t = 6 + gi * 22 + qi * 5; return `.e7k .a${gi}${qi}{animation:e7a${gi}${qi} 14s infinite}
@keyframes e7a${gi}${qi}{0%,${t}%{opacity:0;transform:scale(.7)}${t + 3}%,95%{opacity:1;transform:scale(1)}99%,100%{opacity:0}}`; }).join('\n')).join('\n')}
${E7G.map((_, gi) => { const t = 22 + gi * 22; return `.e7k .r${gi}{animation:e7r${gi} 14s infinite}
@keyframes e7r${gi}{0%,${t}%{opacity:0}${t + 3}%,95%{opacity:1}99%,100%{opacity:0}}`; }).join('\n')}
.e7k [class^="a"]{transform-box:fill-box;transform-origin:center}`,
  svg: `<svg class="e7k" viewBox="0 0 800 400" role="img" aria-label="Drie vragen per gebruikersgroep. Bestuur en staf beantwoorden alle drie met ja en komen uit op E7. Kenniswerkers twee keer ja. Ondersteuning nul keer ja en blijft op E5">
${E7Q.map((q, qi) => `<text x="40" y="${130 + qi * 70}" font-size="14">${q}</text><line x1="40" y1="${150 + qi * 70}" x2="770" y2="${150 + qi * 70}" stroke="#e2e8f0"/>`).join('')}
${E7G.map(([n], gi) => `<text x="${515 + gi * 110}" y="80" text-anchor="middle" font-size="12" font-weight="600">${n}</text>`).join('')}
${E7G.map(([, ans], gi) => ans.map((a, qi) => e7Ans(gi, qi, a)).join('')).join('')}
${E7G.map(([, , r], gi) => `<g class="r${gi}"><rect x="${462 + gi * 110}" y="330" width="106" height="44" rx="10" fill="${r === 'E7' ? '#ea580c' : r === 'E5' ? '#1e40af' : '#ffffff'}" stroke="${r === 'E7' ? '#ea580c' : '#1e40af'}" stroke-width="2"/><text x="${515 + gi * 110}" y="${r.length > 3 ? 349 : 357}" text-anchor="middle" font-size="${r.length > 3 ? 11 : 15}" font-weight="600" ${r.length > 3 ? 'fill="#1e40af"' : 'style="fill:#ffffff"'}>${r.length > 3 ? 'E7, of E5 met' : r}</text>${r.length > 3 ? `<text x="${515 + gi * 110}" y="364" text-anchor="middle" font-size="11" font-weight="600" fill="#1e40af">twee add-ons</text>` : ''}</g>`).join('')}
<text x="40" y="358" font-size="14" class="mu">uitkomst per groep</text>
</svg>`
};

/* 48 · Migratiewizard: policies in drie bakken, met de reden erbij */
const mbBin = (x, t, c, bg) => `<rect x="${x}" y="230" width="220" height="110" rx="10" fill="${bg}" stroke="${c}" stroke-width="2.5"/><text x="${x + 110}" y="262" text-anchor="middle" font-size="15" fill="${c}" font-weight="600">${t}</text>`;
const mbChip = (cls, t) => `<g class="${cls}"><rect x="-105" y="-18" width="210" height="36" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><text x="0" y="5" text-anchor="middle" font-size="12">${t}</text></g>`;
const MB = [
  ['Creditcard, extern gedeeld', 145, 'creditcard en extern delen: één op één'],
  ['Alleen in map /Contracten', 400, 'map wordt site: alleen op siteniveau'],
  ['Filter op File ID', 655, 'File ID heeft geen tegenhanger'],
];
A.migratiebakken = {
  caption: 'De wizard verdeelt je file policies over drie tabbladen. Wat één op één over kan, gaat naar Can migrate. Een policy met een conditie die Purview alleen benadert, komt bij Partial migration. Een policy met een conditie zonder tegenhanger kan niet mee. Dit zijn voorbeelden op basis van Microsofts vergelijkingstabel.',
  css: `
${MB.map((_, i) => `.mbk .c${i}{animation:mbc${i} 14s ease-in-out infinite}.mbk .n${i}{animation:mbn${i} 14s infinite}
@keyframes mbc${i}{0%,${4 + i * 22}%{transform:translate(400px,70px);opacity:0}${7 + i * 22}%{transform:translate(400px,70px);opacity:1}${14 + i * 22}%{transform:translate(400px,140px)}${20 + i * 22}%,95%{transform:translate(${MB[i][1]}px,296px);opacity:1}99%,100%{opacity:0}}
@keyframes mbn${i}{0%,${20 + i * 22}%{opacity:0}${23 + i * 22}%,95%{opacity:1}99%,100%{opacity:0}}`).join('\n')}`,
  svg: `<svg class="mbk" viewBox="0 0 800 400" role="img" aria-label="Drie voorbeeldpolicies vallen in de bakken Can migrate, Partial migration en Cannot migrate, elk met de reden">
<text x="400" y="36" text-anchor="middle" font-size="14" class="mu">file policies uit Defender for Cloud Apps</text>
${mbBin(35, 'Can migrate', '#1e40af', '#eff6ff')}${mbBin(290, 'Partial migration', '#ea580c', '#fff7ed')}${mbBin(545, 'Cannot migrate', '#dc2626', '#fef2f2')}
${MB.map(([t], i) => mbChip('c' + i, t)).join('')}
${MB.map(([, x, why], i) => `<text class="n${i}" x="${x}" y="372" text-anchor="middle" font-size="12" fill="${['#1e40af', '#ea580c', '#dc2626'][i]}" font-weight="600">${why}</text>`).join('')}
</svg>`
};

/* 48 · De overstap: Purview eerst aan, Defender for Cloud Apps pas daarna uit */
const ovRow = (y, label) => `<text x="40" y="${y + 5}" font-size="15" font-weight="600">${label}</text>`;
const ovState = (x, y, cls, t, c, bg) => `<g class="${cls}"><rect x="${x}" y="${y - 18}" width="180" height="36" rx="18" fill="${bg}" stroke="${c}" stroke-width="2"/><text x="${x + 90}" y="${y + 5}" text-anchor="middle" font-size="13" fill="${c}" font-weight="600">${t}</text></g>`;
const OVP = ['1 · migreren', '2 · testen', '3 · Purview aan', '4 · MDA uit', '5 · opruimen'];
A.overstapvolgorde = {
  caption: 'De tool maakt de Purview-policies in testmodus en laat de oude file policy staan. Purview en Defender for Cloud Apps mogen niet tegelijk dezelfde bescherming afdwingen. Zet Purview pas aan na het testen, zet de oude policy daarna uit en verwijder hem als laatste.',
  css: `
${OVP.map((_, i) => `.ovs .p${i}{animation:ovp${i} 15s infinite}
@keyframes ovp${i}{0%,${i * 19}%{opacity:.35}${i * 19 + 2}%,${i * 19 + 17}%{opacity:1}${i * 19 + 19}%,100%{opacity:${i === 4 ? 1 : 0.35}}}`).join('\n')}
.ovs .m0{animation:ovm0 15s infinite}.ovs .m1{animation:ovm1 15s infinite}.ovs .m2{animation:ovm2 15s infinite}
.ovs .u0{animation:ovu0 15s infinite}.ovs .u1{animation:ovu1 15s infinite}.ovs .u2{animation:ovu2 15s infinite}
@keyframes ovm0{0%,57%{opacity:1}59%,100%{opacity:0}}
@keyframes ovm1{0%,57%{opacity:0}59%,76%{opacity:1}78%,100%{opacity:0}}
@keyframes ovm2{0%,76%{opacity:0}78%,97%{opacity:1}99%,100%{opacity:0}}
@keyframes ovu0{0%,1%{opacity:0}3%,38%{opacity:1}40%,100%{opacity:0}}
@keyframes ovu1{0%,38%{opacity:0}40%,97%{opacity:1}99%,100%{opacity:0}}
@keyframes ovu2{0%,100%{opacity:0}}
.ovs .bad{animation:ovbad 15s infinite}
@keyframes ovbad{0%,40%{opacity:0}42%,55%{opacity:1}57%,100%{opacity:0}}`,
  svg: `<svg class="ovs" viewBox="0 0 800 400" role="img" aria-label="Vijf stappen: migreren, testen, Purview aan, Defender for Cloud Apps uit, opruimen. Beide policies mogen niet tegelijk afdwingen">
${OVP.map((t, i) => `<g class="p${i}"><rect x="${40 + i * 148}" y="40" width="136" height="40" rx="20" fill="#eff6ff" stroke="#1e40af" stroke-width="2"/><text x="${108 + i * 148}" y="65" text-anchor="middle" font-size="13" fill="#1e40af" font-weight="600">${t}</text></g>`).join('')}
${ovRow(160, 'Defender for Cloud Apps')}${ovRow(250, 'Purview DLP')}
${ovState(320, 160, 'm0', 'file policy aan', '#1e40af', '#eff6ff')}${ovState(320, 160, 'm1', 'uitgeschakeld', '#64748b', '#f1f5f9')}${ovState(320, 160, 'm2', 'verwijderd', '#64748b', '#ffffff')}
${ovState(320, 250, 'u0', 'Test with notifications', '#ea580c', '#fff7ed')}${ovState(320, 250, 'u1', 'aan', '#1e40af', '#eff6ff')}
<g class="bad"><rect x="530" y="185" width="230" height="44" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/><text x="645" y="212" text-anchor="middle" font-size="13" fill="#dc2626" font-weight="600">even allebei aan: zo kort mogelijk</text></g>
<text x="400" y="330" text-anchor="middle" font-size="14" class="mu">[Migrated] &lt;naam&gt; (1P DLP), per locatie één policy</text>
<text x="400" y="360" text-anchor="middle" font-size="13" class="mu">SharePoint en OneDrive samen in één file policy worden twee Purview-policies</text>
</svg>`
};

/* Sjabloon · Klantreis securitymonitoring (nog niet in een post gebruikt)
   Pas de tekst aan in KR_STEPS: per stap een titel en per kolom max. 2 regels van ± 26 tekens.
   Aantal stappen en timing passen zich automatisch aan. */
const KR_STEPS = [
  { t: 'Gratis check', u: ['Vult uw domeinnaam in'], w: ['Controleren openbare', 'gegevens automatisch'], k: ['Resultaat per e-mail,', 'binnen enkele minuten'] },
  { t: 'Vragenlijst', u: ['Beantwoordt ± 10 vragen', 'over uw situatie'], w: ['Bepalen waar uw', 'grootste risico zit'], k: ['Een pakketadvies', 'op maat'] },
  { t: 'Nulmeting', u: ['Geeft schriftelijk', 'toestemming'], w: ['Voeren de volledige', 'check uit'], k: ['Een rapport van', 'één pagina'] },
  { t: 'Gesprek', u: ['Kiest een pakket', 'dat bij u past'], w: ['Lichten alles toe', 'in gewone taal'], k: ['Een helder plan,', 'geen verrassingen'] },
  { t: 'Monitoring', u: ['Niets: u werkt', 'gewoon door'], w: ['Bewaken 24/7 automatisch,', 'reageren in kantoortijd'], k: ['Een melding vóórdat', 'uw klant het merkt'] },
  { t: 'Maandrapport', u: ['Leest één pagina', 'per maand'], w: ['Geven advies en', 'volgen acties op'], k: ['Aantoonbaar veilig,', 'ook voor uw klanten'] },
];
const KR_T = 3; // seconden per stap
const krX = (i) => 90 + i * (620 / (KR_STEPS.length - 1));
const krCss = () => {
  const n = KR_STEPS.length, seg = 100 / n, p = (v) => Math.max(0, Math.min(100, v)).toFixed(2);
  let s = `
.kr .d{opacity:0}.kr .d0{opacity:1}
.kr .bar{transform-box:fill-box;transform-origin:left center;animation:krbar ${n * KR_T}s infinite}
@keyframes krbar{${KR_STEPS.map((_, i) => `${p(i * seg + 3)}%,${p((i + 1) * seg - 1)}%{transform:scaleX(${(i / (n - 1)).toFixed(4)})}`).join('')}100%{transform:scaleX(0)}}`;
  KR_STEPS.forEach((_, i) => {
    const a = i * seg, b = (i + 1) * seg;
    s += `
.kr .on${i}{animation:kron${i} ${n * KR_T}s infinite}.kr .pl${i}{transform-box:fill-box;transform-origin:center;animation:krpl${i} ${n * KR_T}s infinite}.kr .d${i}{animation:krd${i} ${n * KR_T}s infinite}
@keyframes kron${i}{0%,${p(a + 1)}%{opacity:0}${p(a + 3)}%,97%{opacity:1}100%{opacity:0}}
@keyframes krpl${i}{0%,${p(a + 2)}%{opacity:0;transform:scale(1)}${p(a + 4)}%{opacity:.8}${p(b - 1)}%{opacity:0;transform:scale(1.6)}100%{opacity:0}}
@keyframes krd${i}{0%,${p(a + 1)}%{opacity:0}${p(a + 3)}%,${p(b - 1)}%{opacity:1}${p(b)}%,100%{opacity:0}}`;
  });
  return s;
};
const krLines = (x, lines) => lines.map((l, j) => `<text x="${x}" y="${308 + j * 24}" font-size="15">${l}</text>`).join('');
A.klantreis = {
  caption: 'Van gratis check tot maandrapport: bij elke stap ziet u wat u doet, wat wij doen en wat het u oplevert.',
  css: krCss(),
  svg: `<svg class="kr" viewBox="0 0 800 400" role="img" aria-label="Klantreis in ${KR_STEPS.length} stappen: ${KR_STEPS.map(s => s.t).join(', ')}">
<text x="40" y="44" font-size="15" class="mu">Zo werkt het</text>
<rect x="${krX(0)}" y="106" width="${krX(KR_STEPS.length - 1) - krX(0)}" height="6" rx="3" fill="#22304a"/>
<rect class="bar" x="${krX(0)}" y="106" width="${krX(KR_STEPS.length - 1) - krX(0)}" height="6" rx="3" fill="#3fe0c5"/>
${KR_STEPS.map((st, i) => `<g transform="translate(${krX(i)} 109)">
<circle class="pl${i}" r="22" fill="none" stroke="#3fe0c5" stroke-width="2"/>
<circle r="20" fill="#111a2e" stroke="#3a4a63" stroke-width="2"/>
<g class="on${i}"><circle r="20" fill="#3fe0c5"/></g>
<text y="6" text-anchor="middle" font-size="16" font-weight="600" fill="#8e9bb2">${i + 1}</text>
<g class="on${i}"><text y="6" text-anchor="middle" font-size="16" font-weight="600" fill="#0b1120">${i + 1}</text></g>
<text y="56" text-anchor="middle" font-size="14">${st.t}</text></g>`).join('')}
<rect x="40" y="200" width="720" height="176" rx="12" fill="#111a2e" stroke="#22304a"/>
${KR_STEPS.map((st, i) => `<g class="d d${i}">
<text x="64" y="236" font-size="18" fill="#3fe0c5">Stap ${i + 1} · ${st.t}</text>
<text x="64" y="276" font-size="13" class="mu">U doet</text><text x="304" y="276" font-size="13" class="mu">Wij doen</text><text x="544" y="276" font-size="13" fill="#3fe0c5">U krijgt</text>
${krLines(64, st.u)}${krLines(304, st.w)}${krLines(544, st.k)}</g>`).join('')}
</svg>`
};

export function PostAnimation({ name }) {
  const a = A[name];
  if (!a) return null;
  return (
    <figure className="ta">
      <div className="ta-frame" dangerouslySetInnerHTML={{ __html: `<style>${BASE}${a.css}</style>${a.svg}` }} />
      <figcaption>{a.caption}</figcaption>
    </figure>
  );
}

export const animationNames = Object.keys(A);

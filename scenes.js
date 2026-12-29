/* Her projenin kendi temasındaki çizimi. Anahtarlar projects.js içindeki id ile aynıdır.
   "m" sınıfı olan parçalar, kutunun üzerine gelince hafifçe hareket eder. */
{
  const svg = (w, h, body) =>
    `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;
  const big = (body) => svg(640, 360, body);
  const small = (body) => svg(320, 200, body);
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const rect = (x, y, w, h, fill, r = 0, extra = "") =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
  const circle = (x, y, r, fill, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const line = (d, color, w, extra = "") =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const text = (x, y, size, fill, value, extra = "") =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="800" fill="${fill}" text-anchor="middle" ${extra}>${value}</text>`;

  // Tekrar eden çizim parçaları
  const roundTree = (x, y, s, leaf, dark) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${rect(-6, -46, 12, 50, "#6b4226", 3)}${circle(0, -78, 40, leaf)}${circle(-26, -58, 25, leaf)}${circle(27, -58, 26, leaf)}
    ${circle(14, -88, 17, dark, 'opacity=".45"')}</g>`;
  const pine = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${rect(-5, -14, 10, 18, "#5b3820", 2)}${path("M0-120 30-66H-30Z", c)}${path("M0-92 38-36H-38Z", c)}${path("M0-62 46-8H-46Z", c)}</g>`;
  const pin = (x, y, c) => `<g transform="translate(${x} ${y})" class="m">
    ${path("M0 0C-7-16-23-25-23-43a23 23 0 0 1 46 0C23-25 7-16 0 0Z", c, 'stroke="#fff" stroke-width="4"')}${circle(0, -43, 9, "#fff")}</g>`;

  // PaperProof lifleri için sabit tohumlu rastgelelik (her yüklemede aynı görünür)
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const fibers = range(58).map((i) => {
    const x = rnd() * 700 - 30, y = rnd() * 420 - 30, a = rnd() * 6.28, l = 90 + rnd() * 170;
    const ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l;
    const c = i % 3 === 0 ? "#38d6c4" : i % 3 === 1 ? "#8b63f2" : "#4b3a9c";
    return line(`M${x | 0} ${y | 0}Q${(x + ex) / 2 + rnd() * 70 | 0} ${(y + ey) / 2 - rnd() * 70 | 0} ${ex | 0} ${ey | 0}`, c, (2 + rnd() * 6).toFixed(1), 'opacity=".72"');
  }).join("");

  const paddle = (x, y, rot, n, c) => `<g transform="translate(${x} ${y}) rotate(${rot})"><g class="m">
    ${rect(-7, 40, 14, 92, "#e9b872", 6)}${circle(0, 0, 50, "#fff")}${circle(0, 0, 42, c)}${text(0, 18, 52, "#fff", n)}</g></g>`;

  window.SCENES = {
    /* Tekstil kalite: dokuma kumaş üzerinde ceket, tarama çerçevesindeki kusur, makara ve onay etiketi */
    textile: big(`${rect(0, 0, 640, 360, "#a9c1e6")}
      ${range(27).map((i) => line(`M${i * 25} 0V360`, "#bdd1ef", 9)).join("")}${range(15).map((i) => line(`M0 ${i * 25 + 6}H640`, "#94b0db", 5, 'stroke-dasharray="14 11"')).join("")}
      ${path("M262 46 206 74Q190 84 186 108L168 300 210 308 222 170 216 360H424L418 170 430 308 472 300 454 108Q450 84 434 74L378 46Z", "#142746")}
      ${line("M222 170 216 360M418 170 424 360", "#0b1830", 4)}
      ${path("M270 42H370L320 214Z", "#fff")}${path("M308 62H332L328 82 338 172 320 200 302 172 312 82Z", "#b8145a")}
      ${path("M270 42 250 60 236 120 262 124 254 142 320 222 288 78Z", "#28457a")}${path("M370 42 390 60 404 120 378 124 386 142 320 222 352 78Z", "#28457a")}
      ${line("M320 224V360", "#0b1830", 4)}${circle(306, 250, 7, "#d8b26a")}${circle(306, 296, 7, "#d8b26a")}
      <g transform="translate(4 -54)">${line("M368 262q10-14 16 0t14-4M376 272l10 12", "#ffd23f", 4)}
      <g class="m">${["M348 254V238H364", "M396 238H412V254", "M412 284V300H396", "M364 300H348V284"].map((d) => line(d, "#3dffb0", 6)).join("")}</g></g>
      <g transform="translate(92 196)"><g class="m">${rect(-42, -66, 84, 18, "#e9b872", 6)}${rect(-32, -48, 64, 96, "#b8145a", 4)}${range(6).map((i) => line(`M-30 ${-34 + i * 15}L30 ${-42 + i * 15}`, "#e0528c", 4)).join("")}${rect(-42, 48, 84, 18, "#e9b872", 6)}</g></g>
      ${line("M122 238Q160 300 118 322T30 334", "#b8145a", 4)}
      <g transform="translate(552 176) rotate(8)"><g class="m">${path("M-46-50 0-88 46-50V84H-46Z", "#fff")}${circle(0, -56, 8, "#94b0db")}${circle(0, 2, 27, "#13a35a")}${line("M-12 2-3 12 13-9", "#fff", 7)}${rect(-28, 44, 56, 8, "#142746", 4)}${rect(-28, 60, 36, 8, "#a9c1e6", 4)}</g></g>`),

    /* EcoVoice: orman, ağaçtan yayılan ses, harita iğneleri (kırmızı yeni, sarı müdahalede, yeşil çözüldü) */
    ecovoice: big(`${rect(0, 0, 640, 360, "#cdebc5")}${circle(520, 78, 42, "#ffd95a")}
      ${path("M0 214Q120 130 260 196T520 176T640 206V360H0Z", "#8fcf86")}
      ${pine(52, 246, .82, "#2f7d4a")}${pine(112, 256, .62, "#3a8f57")}${pine(596, 244, .9, "#2f7d4a")}${pine(540, 250, .6, "#3a8f57")}
      ${path("M0 262Q170 206 330 254T640 246V360H0Z", "#4fa85c")}
      ${[78, 112, 146].map((r, i) => line(`M${320 - r} 168A${r} ${r} 0 0 1 ${320 + r} 168`, "#1c6b3c", 7, `opacity="${[.75, .5, .28][i]}" class="m"`)).join("")}
      ${roundTree(320, 292, 1.35, "#2f9150", "#1c6b3c")}
      ${path("M0 306Q200 270 400 304T640 296V360H0Z", "#2f7d4a")}
      ${roundTree(168, 318, .72, "#79c46a", "#3a8f57")}${roundTree(476, 322, .8, "#79c46a", "#3a8f57")}
      ${pin(230, 300, "#e0382e")}${pin(410, 292, "#f4b400")}${pin(556, 326, "#13a35a")}`),

    /* Ludex: hakem puan tabelaları, işaretlenmiş rapor ve düdük */
    ludex: big(`${rect(0, 0, 640, 360, "#4a22d4")}${path("M0 360 250 0H420L170 360Z", "#5a31ea")}${path("M430 360 640 58V360Z", "#2f63ff")}
      <g transform="translate(320 186) rotate(-4)">${rect(-102, -138, 204, 288, "#fff", 10)}${rect(-78, -112, 96, 14, "#1b1040", 4)}
      ${[-80, -60, -40, 8, 28, 72, 92, 112].map((y, i) => rect(-78, y, [156, 140, 150, 156, 118, 150, 132, 90][i], 8, "#d5cdf2", 4)).join("")}
      ${rect(-84, -18, 168, 20, "#ffe45c", 4)}${rect(-78, -12, 146, 8, "#8d7b1c", 4)}${rect(-84, 46, 120, 20, "#a5f0cf", 4)}${rect(-78, 52, 104, 8, "#1c7d55", 4)}</g>
      ${paddle(122, 118, -14, 8, "#ff4f8b")}${paddle(520, 104, 12, 9, "#00b8d9")}
      <g transform="translate(500 288) rotate(-10)"><g class="m">${path("M-70-22H30A36 36 0 1 1-4 26L-14 8H-70Z", "#ffd23f")}${circle(30, 14, 15, "#4a22d4")}${line("M62-6Q96-40 118-10", "#fff", 5)}</g></g>
      <g transform="translate(142 300)">${line("M-34 4-12 26 34-26", "#7dffc8", 14)}</g>`),

    /* Haber akışı: gazete sayfası */
    news: big(`${rect(0, 0, 640, 360, "#d4212c")}
      <g transform="translate(330 40) rotate(5)">${rect(-190, 0, 400, 380, "#b8b3aa", 4)}</g>
      <g transform="translate(310 34) rotate(-3)">${rect(-200, 0, 400, 380, "#f7f5f0", 4)}
      ${rect(-176, 24, 352, 38, "#1a1a1a", 2)}${rect(-160, 38, 150, 10, "#f7f5f0", 2)}${rect(96, 38, 64, 10, "#d4212c", 2)}
      ${rect(-176, 78, 214, 20, "#1a1a1a", 2)}${rect(-176, 106, 168, 20, "#1a1a1a", 2)}
      ${rect(-176, 142, 214, 128, "#8fc3dd")}${path("M-176 270-110 184-62 236-26 200 38 270Z", "#2f5d73")}${circle(4, 172, 14, "#ffd95a")}
      ${range(12).map((i) => rect(56, 80 + i * 16, i % 4 === 3 ? 74 : 120, 7, "#aaa59b", 2)).join("")}
      ${range(5).map((i) => rect(-176, 284 + i * 14, 100, 6, "#aaa59b", 2) + rect(-62, 284 + i * 14, 100, 6, "#aaa59b", 2)).join("")}</g>
      <g transform="translate(520 236)"><g class="m">${path("M-34-58H34V56L0 28-34 56Z", "#ffd23f")}${line("M-14-14 0 2 20-24", "#1a1a1a", 9)}</g></g>`),

    /* Not uygulaması: yapışkan notlar */
    notes: big(`${rect(0, 0, 640, 360, "#bfa8f2")}
      ${[[150, 128, -9, "#ffe066", 4], [322, 170, 4, "#ff9ec4", 5], [498, 124, 10, "#8ce8c3", 3], [196, 292, 6, "#9ad4ff", 3], [462, 296, -6, "#ffc078", 3]].map(([x, y, r, c, n]) =>
        `<g transform="translate(${x} ${y}) rotate(${r})"><g class="m">${rect(-72, -66, 152, 146, "#7f63bf", 2, 'opacity=".35"')}${path("M-78-74H78V48L50 76H-78Z", c)}${path("M78 48H50V76Z", "#fff", 'opacity=".55"')}
        ${range(n).map((i) => line(`M-56 ${-34 + i * 20}h${i === n - 1 ? 58 : 108 - i * 9}`, "#3d2a66", 6, 'opacity=".6"')).join("")}${circle(0, -72, 10, "#d6336c")}${circle(-3, -75, 3, "#fff")}</g></g>`).join("")}`),

    /* Su tüketimi: damla, dalga ve tahmin çizgisi */
    water: big(`${rect(0, 0, 640, 360, "#0b77c9")}${range(5).map((i) => line(`M0 ${50 + i * 46}H640`, "#3b97dd", 2)).join("")}
      ${line("M30 190 110 158 186 176 262 116", "#fff", 8)}
      ${line("M378 134 452 78 530 98 612 44", "#9ff0ff", 8, 'stroke-dasharray="2 18"')}
      <g class="m">${path("M320 42C356 106 398 144 398 194a78 78 0 0 1-156 0C242 144 284 106 320 42Z", "#7fe0ff")}${path("M320 42C356 106 398 144 398 194a78 78 0 0 1-78 78Z", "#4fc6f5")}${line("M272 196a48 48 0 0 0 28 42", "#fff", 9)}</g>
      <g transform="translate(530 98)">${circle(0, 0, 20, "#ff5a4e")}${rect(-3, -11, 6, 13, "#fff", 3)}${circle(0, 8, 3.6, "#fff")}</g>
      ${path("M0 268Q80 232 160 268T320 268T480 268T640 268V360H0Z", "#35b3ea")}${path("M0 304Q80 274 160 304T320 304T480 304T640 304V360H0Z", "#0a5596")}`),

    /* PaperProof: kâğıt lifleri, tarama çerçevesi ve blok zinciri */
    paper: big(`${rect(0, 0, 640, 360, "#10142e")}${fibers}
      <g class="m">${rect(212, 62, 216, 176, "#10142e", 0, 'opacity=".45"')}
      ${["M212 104V62H254", "M386 62H428V104", "M428 196V238H386", "M254 238H212V196"].map((d) => line(d, "#3dffb0", 8)).join("")}${line("M194 150H446", "#3dffb0", 5)}</g>
      ${[176, 320, 464].map((x, i) => (i ? line(`M${x - 106} 302H${x - 38}`, "#fff", 8) : "") + `<g transform="translate(${x} 302)">${path("M0-40 35-20V20L0 40-35 20V-20Z", ["#8b63f2", "#5b8cff", "#38d6c4"][i])}${path("M0-40 35-20 0 0-35-20Z", "#fff", 'opacity=".35"')}${line("M0 0V40", "#10142e", 3)}</g>`).join("")}`),

    /* Viraj Haritası: yolun sol sınırı turkuaz, sağ sınırı turuncu, ortada apeks */
    curve: big(`${rect(0, 0, 640, 360, "#f7c65b")}${circle(150, 92, 46, "#fff3c4")}
      ${path("M0 150 90 86 176 138 268 62 380 146 470 92 640 160V360H0Z", "#c4683c")}${path("M0 176Q200 126 380 168T640 164V360H0Z", "#7b8f3f")}
      ${path("M96 360C190 262 440 262 436 196 432 160 372 156 330 158L352 146C440 142 520 152 524 200 530 274 420 292 412 360Z", "#2b2e37")}
      ${line("M108 358C200 264 440 264 437 198 433 164 376 158 336 157", "#22e3d2", 8)}${line("M404 358C412 290 522 270 518 202 512 156 436 146 356 148", "#ff7a1a", 8)}
      ${line("M262 358C318 292 474 272 478 206", "#fff", 5, 'stroke-dasharray="18 18"')}
      <g class="m">${circle(434, 220, 22, "#fff")}${circle(434, 220, 12, "#e0245e")}</g>
      <g transform="translate(300 318) rotate(38)">${rect(-7, -44, 14, 28, "#111", 6)}${rect(-7, 18, 14, 28, "#111", 6)}${rect(-10, -22, 20, 46, "#e0245e", 9)}${line("M-24-20H24", "#111", 6)}${circle(0, 2, 13, "#fff")}</g>`),

    /* Dersini Bil: defter sayfası, tamamlanan konular, net grafiği ve kalem */
    lesson: big(`${rect(0, 0, 640, 360, "#2563eb")}<g transform="translate(300 190) rotate(-3)">${rect(-206, -160, 420, 360, "#fff", 12)}
      ${range(9).map((i) => line(`M-176 ${-112 + i * 34}H196`, "#cfe0ff", 3)).join("")}${line("M-130-150V190", "#ff9aa8", 4)}
      ${range(5).map((i) => circle(-184, -118 + i * 66, 8, "#2563eb")).join("")}
      ${[["#16a34a", 128], ["#0891b2", 104], ["#eab308", 118]].map(([c, w], i) => `<g transform="translate(-104 ${-122 + i * 34})">${rect(-10, -11, 22, 22, c, 5)}${line("M-5 0-1 5 7-5", "#fff", 4)}${rect(26, -5, w, 10, "#30436e", 5)}</g>`).join("")}
      ${line("M-100 116-46 84 8 96 62 44 116 58 176-6", "#14b8a6", 9)}${[[-100, 116], [-46, 84], [8, 96], [62, 44], [116, 58], [176, -6]].map(([x, y]) => circle(x, y, 9, "#fff", 'stroke="#14b8a6" stroke-width="5"')).join("")}</g>
      <g transform="translate(552 218) rotate(28)"><g class="m">${rect(-17, -140, 34, 26, "#ff8fa3", 8)}${rect(-17, -118, 34, 14, "#c9ced8")}${rect(-17, -104, 34, 170, "#ffc531")}${rect(-5, -104, 10, 170, "#ffdb77")}${path("M-17 66H17L0 112Z", "#f6d7a8")}${path("M-6 96H6L0 112Z", "#1c2540")}</g></g>`),

    /* İnsan mı yapay zekâ mı: solda el yazısı, sağda düzenli kod, ortada büyüteç */
    human: big(`${rect(0, 0, 320, 360, "#ffb8a1")}${rect(320, 0, 320, 360, "#0d2b26")}
      ${range(8).map((i) => { const y = 48 + i * 40, n = [7, 5, 8, 6, 4, 7, 5, 6][i]; return line(`M36 ${y}` + range(n).map((k) => `q8 ${k % 2 ? 18 : -20} 17 ${(k * 7) % 5 - 2}t17 2`).join(""), "#7a1f2b", 5); }).join("")}
      ${range(9).map((i) => rect(372 + [0, 24, 48, 48, 24, 24, 48, 24, 0][i], 38 + i * 34, [54, 86, 40, 70, 62, 92, 52, 78, 40][i], 13, ["#5ef2b4", "#7dc8ff", "#ffd166"][i % 3], 3) + rect(372 + [0, 24, 48, 48, 24, 24, 48, 24, 0][i] + [62, 94, 48, 78, 70, 100, 60, 86, 48][i], 38 + i * 34, [70, 34, 92, 46, 80, 30, 66, 44, 26][i], 13, "#2f6a60", 3)).join("")}
      <g class="m">${line("M382 250 446 322", "#1a1a1a", 24)}${circle(320, 176, 94, "#1a1a1a")}${circle(320, 176, 80, "#fff")}${path("M320 96a80 80 0 0 1 0 160Z", "#c9fbe6")}
      ${line("M264 178q8-24 18 0t18 0", "#7a1f2b", 8)}${text(320, 194, 1, "#fff", "")}${line("M352 156 336 178 352 200M370 156 386 178 370 200", "#0d2b26", 8)}</g>`),

    /* Tiny House: gece, tekerlekli küçük ev ve rezervasyon takvimi */
    house: big(`${rect(0, 0, 640, 360, "#27356b")}${circle(540, 74, 34, "#ffe9a8")}${circle(524, 64, 30, "#27356b")}
      ${[[60, 50], [130, 96], [220, 36], [400, 44], [470, 110], [610, 150], [30, 150], [330, 80]].map(([x, y], i) => circle(x, y, i % 2 ? 3 : 4.5, "#fff")).join("")}
      ${pine(70, 300, 1.25, "#173b3f")}${pine(140, 304, .85, "#1f5150")}${pine(590, 300, 1.15, "#173b3f")}${path("M0 292Q320 262 640 292V360H0Z", "#1f5150")}
      ${path("M196 156 300 82 452 128V156Z", "#d9573f")}${rect(212, 150, 226, 134, "#e8a765")}${range(6).map((i) => line(`M212 ${172 + i * 20}H438`, "#cf8c4a", 3)).join("")}
      ${rect(236, 180, 72, 62, "#ffe27a", 4)}${line("M272 180V242M236 211H308", "#8a4c26", 5)}${rect(346, 176, 58, 108, "#2e8c86", 4)}${circle(392, 234, 5, "#ffe27a")}
      ${rect(196, 282, 258, 12, "#3b2a3f", 4)}${[262, 388].map((x) => circle(x, 300, 20, "#17142a") + circle(x, 300, 8, "#c9ced8")).join("")}
      <g transform="translate(524 212) rotate(6)"><g class="m">${rect(-54, -48, 108, 104, "#fff", 8)}${path("M-54-20V-40a8 8 0 0 1 8-8H46a8 8 0 0 1 8 8V-20Z", "#d9573f")}${range(12).map((i) => rect(-42 + (i % 4) * 23, -8 + Math.floor(i / 4) * 20, 15, 13, i > 4 && i < 8 ? "#2e8c86" : "#d8dcec", 3)).join("")}</g></g>`),

    /* --- Küçük projeler --- */
    words: small(`${rect(0, 0, 320, 200, "#ffd34d")}${["WORDS", "LEARN"].map((w, r) => [...w].map((c, i) =>
      `<g ${r ? 'class="m"' : ""}>${rect(38 + i * 50, 48 + r * 54, 44, 46, r ? "#1f9d62" : ["#1f9d62", "#5b5670", "#ef8b2c", "#5b5670", "#ef8b2c"][i], 6)}${text(60 + i * 50, 81 + r * 54, 28, "#fff", c)}</g>`).join("")).join("")}`),

    motor: small(`${rect(0, 0, 320, 200, "#1d1d22")}${line("M84 164A88 88 0 1 1 236 164", "#4a4a55", 16)}${line("M84 164A88 88 0 0 1 120 42", "#3ddc84", 16)}${line("M214 50A88 88 0 0 1 236 164", "#ff3b30", 16)}
      <g class="m">${line("M160 120 208 74", "#ff3b30", 8)}</g>${circle(160, 120, 13, "#fff")}${range(13).map((i) => { const h = [6, 14, 26, 12, 34, 18, 40, 22, 30, 12, 24, 14, 6][i]; return rect(110 + i * 8, 170 - h / 2, 4, h, "#ffb84d", 2); }).join("")}`),

    turtle: small(`${rect(0, 0, 320, 200, "#5fd3d0")}${path("M0 140Q80 112 160 138T320 132V200H0Z", "#ffe1a0")}
      <g transform="translate(158 118)"><g class="m">${[[-46, 26, -24], [38, 28, 20], [-34, 34, 12], [28, 36, -10]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="10" transform="rotate(${r} ${x} ${y})" fill="#5fae4a"/>`).join("")}
      ${circle(76, 2, 21, "#5fae4a")}${circle(82, -4, 4, "#14321a")}${path("M-60 24A60 58 0 0 1 60 24Z", "#2c7a44")}${path("M-18-6 0-20 18-6 12 14H-12Z", "#7cc95f")}${path("M-48 14-30-12-24 14Z", "#7cc95f")}${path("M48 14 30-12 24 14Z", "#7cc95f")}</g></g>
      ${text(262, 52, 30, "#0c4a5a", "+1")}`),

    secret: small(`${rect(0, 0, 320, 200, "#3a3f58")}${range(5).map((r) => range(12).map((c) => circle(20 + c * 26, 24 + r * 38, 4, "#555c7d")).join("")).join("")}
      <g class="m">${line("M130 92V70a30 30 0 0 1 60 0V92", "#d7dcf0", 13)}</g>${rect(108, 88, 104, 82, "#ffb627", 12)}${circle(160, 122, 11, "#3a3f58")}${path("M154 126H166L170 150H150Z", "#3a3f58")}`),

    listing: small(`${rect(0, 0, 320, 200, "#ff8552")}${rect(36, 92, 96, 78, "#d99a5b", 4)}${path("M36 92 52 70H148L132 92Z", "#f0bb80")}${path("M132 92 148 70V148L132 170Z", "#b87a40")}${rect(74, 92, 18, 30, "#fff3df")}
      ${line("M166 118H200M188 104 204 118 188 132", "#fff", 8)}<g transform="translate(252 108) rotate(14)"><g class="m">${path("M-36-30 0-62 36-30V54H-36Z", "#fff")}${circle(0, -34, 8, "#ff8552")}${rect(-22, -6, 44, 9, "#2d3047", 4)}${rect(-22, 12, 30, 9, "#b9bdd0", 4)}${rect(-22, 30, 38, 9, "#1f9d62", 4)}</g></g>`),

    knapsack: small(`${rect(0, 0, 320, 200, "#b9dca0")}${line("M136 60a24 24 0 0 1 48 0", "#6a3d1e", 9)}${rect(104, 56, 112, 122, "#c2622d", 26)}${rect(116, 116, 88, 48, "#e08744", 10)}${path("M104 84a26 28 0 0 1 26-28H190a26 28 0 0 1 26 28V98H104Z", "#8f4119")}${rect(150, 88, 20, 24, "#ffd34d", 4)}
      ${[[56, 140, "#2f6fdb", 18], [56, 92, "#ffd34d", 14], [262, 138, "#d6336c", 20], [262, 84, "#1f9d62", 15]].map(([x, y, c, s]) => `<g class="m">${rect(x - s, y - s, s * 2, s * 2, c, 5)}</g>`).join("")}`),

    pomodoro: small(`${rect(0, 0, 320, 200, "#ffe3dc")}${path("M160 176C98 176 78 138 82 106 86 72 122 58 160 66 198 58 234 72 238 106 242 138 222 176 160 176Z", "#e5383b")}${path("M160 66C146 44 126 44 114 50 128 56 136 66 138 78 146 72 154 70 160 74 168 70 176 72 184 78 184 66 194 56 208 50 192 42 172 46 160 66Z", "#2f9150")}${line("M160 62V38", "#2f9150", 8)}
      ${circle(160, 122, 34, "#fff")}<g class="m">${line("M160 122V100", "#5a1014", 6)}</g>${line("M160 122H176", "#5a1014", 6)}`),

    bmi: small(`${rect(0, 0, 320, 200, "#a7e0e8")}${rect(36, 18, 34, 164, "#fff6cf", 4)}${range(9).map((i) => line(`M36 ${34 + i * 17}h${i % 2 ? 11 : 20}`, "#1c5a66", 4)).join("")}
      ${rect(108, 92, 176, 86, "#fff", 18)}${path("M146 146A50 50 0 0 1 246 146Z", "#1c5a66")}<g class="m">${line("M196 146 214 112", "#ffd34d", 7)}</g>${rect(126, 178, 26, 8, "#1c5a66", 3)}${rect(240, 178, 26, 8, "#1c5a66", 3)}`),

    costume: small(`${rect(0, 0, 320, 200, "#2a0f2e")}${path("M0 0H92Q84 110 34 200H0Z", "#c2185b")}${path("M320 0H228Q236 110 286 200H320Z", "#c2185b")}${path("M30 0H56Q54 110 14 200H0V150Q28 80 30 0Z", "#8e1145")}${path("M290 0H264Q266 110 306 200H320V150Q292 80 290 0Z", "#8e1145")}
      <g class="m">${path("M106 74Q160 98 214 74 218 128 188 138 168 142 160 122 152 142 132 138 102 128 106 74Z", "#ffcf3f")}${path("M122 100Q136 90 148 106 134 116 122 100ZM198 100Q184 90 172 106 186 116 198 100Z", "#2a0f2e")}${line("M160 82V60M142 78 132 58M178 78 188 58", "#5fd3d0", 7)}</g>`),

    planner: small(`${rect(0, 0, 320, 200, "#9fb4ff")}${path("M160 52Q110 32 48 44V164Q110 152 160 172Z", "#fff")}${path("M160 52Q210 32 272 44V164Q210 152 160 172Z", "#eef1ff")}${line("M160 52V172", "#5a6fd0", 5)}
      ${range(4).map((i) => circle(70, 74 + i * 22, 6, ["#1f9d62", "#1f9d62", "#ef8b2c", "#c9d2f7"][i]) + line(`M86 ${74 + i * 22}h${[50, 40, 52, 34][i]}`, "#6b7bc4", 5)).join("")}
      ${[24, 42, 36, 62].map((h, i) => `<g class="m">${rect(182 + i * 20, 144 - h, 13, h, "#5a3fd6", 3)}</g>`).join("")}`),
  };
}

/* Build a box: answer two questions or pick by hand; names appear handwritten on the labels of the shop's real six-oil box. */
window.FEATURE = (() => {
 const O = { oud: ['Oud', 'عود', 'w', 'e'], lotus: ['Blue Lotus', 'لوتس أزرق', 'f', 'd'], papyrus: ['Papyrus', 'بردي', 'g', 'd'], jasmine: ['Jasmine', 'ياسمين', 'f', 'e'], amber: ['Amber', 'عنبر', 'w', 'e'], musk: ['Musk', 'مسك', 's', 'd'], rose: ['Rose', 'ورد', 'f', 'd'], sandal: ['Sandal', 'صندل', 'w', 'd'], mint: ['Mint', 'نعناع', 'g', 'd'], saffron: ['Saffron', 'زعفران', 's', 'e'], vanilla: ['Vanilla', 'فانيليا', 's', 'e'], lemon: ['Lemongrass', 'حشيشة الليمون', 'g', 'e'] };
 // label centre on the photo in %: x, y, tilt
 const L = [[15.6, 60, 4], [26.8, 61.6, 3], [39.6, 63.6, 2], [52, 61.2, 0], [64.9, 61.5, -3], [77.2, 61.4, -5]];
 return KIT.feat({
  max: { oils: 6 }, st: { mood: 'w', when: 'e', oils: ['oud', 'amber', 'sandal', 'saffron', 'jasmine', 'vanilla'] },
  head: [['Build a box', 'كوّن صندوقك'], ['Six oils, <em>labelled by hand.</em>', 'ستة زيوت <em>مكتوبة باليد.</em>'], ['This is the shop\'s own gift box. Tell us what you like and we fill it, then swap anything you want.', 'هذا صندوق الهدايا الحقيقي في المتجر. أخبرنا بذوقك لنملأه، ثم بدّل ما تشاء.']],
  html: k => `<div class="k-g lp-g"><div class="lp-b k-st" id="lpB"><img src="media/box.jpg" alt="${k.tx(['The red velvet box with six bottles', 'الصندوق المخملي الأحمر بست زجاجات'])}">${L.map((l, i) => `<b style="left:${l[0]}%;top:${l[1]}%;--a:${l[2]}deg" data-l="${i}"></b>`).join('')}<p class="k-cap"><span id="lpC"></span></p></div>
   <div class="k-card">${k.lab(['I am drawn to', 'أميل إلى'])}${k.seg('mood', [['w', ['Wood & smoke', 'الخشب والدخان']], ['f', ['Flowers', 'الزهور']], ['g', ['Fresh & green', 'الانتعاش']], ['s', ['Warm & soft', 'الدفء والنعومة']]])}${k.lab(['Mostly for', 'غالبًا لـ'])}${k.seg('when', [['d', ['Daytime', 'النهار']], ['e', ['Evening', 'المساء']]])}
   ${k.lab(['In the box (tap to swap, up to six)', 'في الصندوق (اضغط للتبديل، حتى ستة)'])}${k.seg('oils', Object.entries(O))}${k.form({ day: ['Pick up on', 'موعد الاستلام'], btn: ['Reserve this box', 'احجز هذا الصندوق'] })}</div></div>`,
  draw: (k, key) => {
   if (key === 'mood' || key === 'when') { const s = id => (O[id][2] === k.st.mood ? 2 : 0) + (O[id][3] === k.st.when ? 1 : 0); k.st.oils = Object.keys(O).sort((a, b) => s(b) - s(a)).slice(0, 6); k.mark('oils'); }
   k.$$('#lpB [data-l]').forEach((e, i) => { const n = k.st.oils[i] ? k.tx(O[k.st.oils[i]]) : ''; if (e.textContent !== n) { e.textContent = n; e.classList.remove('w'); void e.offsetWidth; e.classList.add('w'); e.style.setProperty('--n', Math.max(4, ...n.split(' ').map(x => x.length))); } });
   const n = k.st.oils.length; k.$('#lpC').textContent = n === 6 ? k.tx(['The box is full.', 'اكتمل الصندوق.']) : k.tx([`${6 - n} more to choose.`, `بقي ${6 - n}.`]);
  },
  rec: k => ({ services: ['box'], kind: 'box', oilset: k.st.oils.map(o => O[o][0]).join(', ') }),
  msg: k => k.tx(['Gift box: ', 'صندوق هدية: ']) + k.st.oils.map(o => k.tx(O[o])).join(k.i ? '، ' : ', ')
 });
})();

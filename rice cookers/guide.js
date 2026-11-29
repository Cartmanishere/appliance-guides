'use strict';

// Course limits and timer lead times come from the SR-N310E manual, pp. 10-13 and 36.
const courses = [
  {id:'standard',label:'Everyday rice',jp:'ふつう',name:'Your everyday bowl.',tag:'START HERE / STANDARD',time:'48 min',cups:'0.5–5.5 cups',line:'白米・無洗米',water:'White / rinse-free',intro:'The best starting point for ordinary white rice. Balanced texture, without the firmer result of the factory Eco setting.',tip:'No separate soaking or final rest needed. Start with this course before adjusting texture or water.',timer:'60 min'},
  {id:'firm',label:'Firmer grains',jp:'かため',name:'More bite. Less stick.',tag:'TEXTURE / FIRM',time:'45 min',cups:'0.5–5.5 cups',line:'白米・無洗米',water:'White / rinse-free',intro:'Choose this when you want firmer, more separate grains. A useful change for rice served with a stir-fry.',tip:'For sushi or rice served with curry, choose the Sushi / curry option here. It uses the same course but a different water line.',timer:'60 min'},
  {id:'soft',label:'Softer rice',jp:'やわらか',name:'A softer spoonful.',tag:'TEXTURE / SOFT',time:'54 min',cups:'0.5–5.5 cups',line:'白米・無洗米',water:'White / rinse-free',intro:'Moist, soft rice for when Standard feels too firm. The cooker changes the program; start with the normal water line.',tip:'Soft rice is not porridge. For a loose, spoonable bowl, use the dedicated Porridge course and its water line.',timer:'70 min'},
  {id:'chewy',label:'Chewier rice',jp:'もちもち',name:'A little more chew.',tag:'TEXTURE / CHEWY',time:'51 min',cups:'0.5–5.5 cups',line:'白米・無洗米',water:'White / rinse-free',intro:'Makes ordinary white rice stickier and chewier. Try it for a rice bowl with toppings added after cooking.',tip:'Use ordinary white or rinse-free rice. This is not the course for glutinous (sweet / sticky) rice; use Sticky rice for that.',timer:'60 min'},
  {id:'sushi',label:'Sushi / curry',jp:'かため',name:'Rice for the main event.',tag:'PAIRING / SUSHI OR CURRY',time:'45 min',cups:'0.5–5.5 cups',line:'すし・カレー',water:'Sushi / curry',intro:'Use Firm with the lower Sushi / curry water line for rice that holds up to seasoning or sauce.',tip:'Cook rice only. Add curry sauce on the plate. For sushi, transfer cooked rice to a separate bowl before adding vinegar; do not season in the coated pot.',timer:'60 min'},
  {id:'fast',label:'In a hurry',jp:'高速',name:'Dinner, a little sooner.',tag:'TIME SAVER / FAST',time:'26–30 min',cups:'0.5–5.5 cups',line:'白米・無洗米',water:'White / rinse-free',intro:'Shortens the soaking stage to get rice ready faster. Expect a slightly firmer result than Standard.',tip:'The countdown appears only near the last 10 minutes. A blank countdown before then does not mean cooking has stopped.',timer:'40 min'},
  {id:'small',label:'A small batch',jp:'少量',name:'Small batch, done right.',tag:'COOK LESS / SMALL BATCH',time:'47 min',cups:'0.5–1.5 cups',line:'白米・無洗米',water:'White / rinse-free',intro:'A dedicated program for a small amount of rice, designed to keep the grains from becoming hard.',tip:'This is about better small batches, not speed. Never use it above 1.5 rice cups. A half cup means half of the supplied 180 mL cup.',timer:'60 min'},
  {id:'eco',label:'Save energy',jp:'エコ炊飯',name:'A lower-energy bowl.',tag:'ENERGY / ECO',time:'42 min',cups:'0.5–5.5 cups',line:'エコ炊飯',water:'Eco',intro:'Uses lower heating power and makes slightly firmer rice. This is the factory default, not the Standard course.',tip:'Use the Eco water line. Panasonic’s 3-cup test used 158 Wh on Eco versus 210 Wh on Standard; your result will vary.',timer:'60 min'},
  {id:'mixed',label:'Rice + ingredients',jp:'炊込み',name:'Let the rice take the flavor.',tag:'RECIPE / MIXED RICE',time:'53–57 min',cups:'1–3 cups',line:'白米・無洗米',water:'White / rinse-free',intro:'For rice cooked with the approved recipe ingredients and seasoning. This is different from Multigrain.',tip:'Add seasoning, then water to the rice mark, then small-cut ingredients on top. Do not mix the solids in. Maximum 75 g ingredients per rice cup. Cook at once; no timer or Keep warm.',timer:null,recipe:true},
  {id:'porridge',label:'Porridge',jp:'おかゆ',name:'Slow down with a soft bowl.',tag:'RECIPE / PORRIDGE',time:'51–60 min',cups:'0.5–1.5 cups',cupNote:'With ingredients: 0.5–1 cup',line:'おかゆ',water:'Porridge',intro:'Makes loose rice porridge from raw rice. Try the manual’s sweet potato recipe for a simple change.',tip:'No cooked rice or milk. Season after cooking. With ingredients: maximum 150 g per rice cup and no more than 1 cup of rice. Do not keep warm. This guide recommends cooking added-ingredient recipes at once.',timer:'80 min for plain porridge',recipe:true},
  {id:'sticky',label:'Sticky rice',jp:'おこわ',name:'Meet a different kind of rice.',tag:'RECIPE / STICKY RICE',time:'44–48 min',cups:'1–3 cups',line:'炊きおこわ',water:'Sticky rice',intro:'A dedicated course for glutinous rice, also called sweet or sticky rice. Try red bean rice or the manual’s sticky-and-white rice blend.',tip:'Maximum 75 g added ingredients per rice cup. Beans must be boiled separately first. Put ingredients on top; no timer or Keep warm. Follow the recipe’s extra-water rule if blending in white rice.',timer:null,recipe:true},
  {id:'multigrain',label:'Multigrain',jp:'雑穀米',name:'Bring a few grains along.',tag:'RICE TYPE / MULTIGRAIN',time:'51–55 min',cups:'0.5–4 cups',line:'白米・無洗米',water:'White / rinse-free*',intro:'For white rice with a grain mix. The manual also places sprouted brown rice, partly milled rice, and rice with the germ intact in this course.',tip:'Add no more than 30 g mixed grains per cup of white rice. Follow packet water instructions where given. No texture choice and no Keep warm. Avoid a timer for homemade sprouted brown rice.',timer:'60 min',rice:'雑穀米',riceEnglish:'Multigrain'},
  {id:'brown',label:'Brown rice',jp:'玄米',name:'Give brown rice its time.',tag:'RICE TYPE / BROWN RICE',time:'72–79 min',cups:'1–3 cups',line:'玄米',water:'Brown rice',intro:'A longer program made for brown rice. Select the rice type; there is no separate texture setting.',tip:'Do not mix brown rice with white or rinse-free rice. Do not use the pre-soaked double-press shortcut or Keep warm. The countdown appears near the final 10 minutes.',timer:'100 min',rice:'玄米',riceEnglish:'Brown rice'}
];

const choices = document.getElementById('course-choices');
const result = document.getElementById('course-result');

function renderCourse(course) {
  choices.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.course === course.id));
  });
  const rice = course.rice || '白米 / 無洗米';
  const riceEnglish = course.riceEnglish || 'White / rinse-free';
  result.innerHTML = `
    <p class="eyebrow">${course.tag}</p>
    <div class="result-heading"><h3>${course.name}</h3><span class="jp-name" lang="ja">${course.jp}</span></div>
    <p class="result-intro">${course.intro}</p>
    <dl class="course-stats">
      <div><dt>Approx. time</dt><dd>${course.time}</dd></div>
      <div><dt>Dry rice amount</dt><dd>${course.cups}${course.cupNote ? `<small>${course.cupNote}</small>` : '<small>Supplied 180 mL rice cup</small>'}</dd></div>
      <div><dt>Water line</dt><dd>${course.water}<small lang="ja">${course.line}</small></dd></div>
    </dl>
    <p class="eyebrow" style="margin-bottom:6px">MATCH THESE ON YOUR DISPLAY</p>
    <div class="course-route"><span class="setting"><span lang="ja">${rice}</span><small>Rice type: ${riceEnglish}</small></span><span aria-hidden="true">→</span>${course.rice ? '' : `<span class="setting"><span lang="ja">${course.jp}</span><small>Select with arrows</small></span><span aria-hidden="true">→</span>`}<span class="setting"><span lang="ja">炊飯</span><small>Press Cook once</small></span></div>
    <p class="course-tip">${course.tip}</p>
    <p class="small">${course.timer ? `<b>Ready-at timer:</b> allow at least ${course.timer}.` : '<b>Ready-at timer:</b> not available for this course.'}${course.recipe ? ' <a href="#recipes">Open a manual recipe ↗</a>' : ''}</p>
    <a class="source" href="sources/SR-N3E.pdf#page=6">Manual pp. 10–13, 36 ↗</a>`;
}

courses.forEach(course => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'course-choice';
  button.dataset.course = course.id;
  button.setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-controls', 'course-result');
  button.innerHTML = `${course.label}<span lang="ja">${course.jp}</span>`;
  button.addEventListener('click', () => renderCourse(course));
  choices.append(button);
});
renderCourse(courses[0]);
document.getElementById('course-finder').hidden = false;

const buttonHelp = {
  rice: {jp:'お米',name:'Rice type',text:'Press to cycle through White (白米), Rinse-free (無洗米), Multigrain (雑穀米), and Brown rice (玄米). Match the grain you put in the pot.',note:'For Mixed rice, Porridge, or Sticky rice, first choose White or Rinse-free, then use the arrows to select the cooking course.'},
  history: {jp:'りれき',name:'History',text:'Press to recall a past cooking course. Press again to move to older entries. Check the display, then press Cook to start.',note:'It remembers three courses, not rice amounts or recipes. Always measure rice and use the right water line.'},
  arrows: {jp:'⌃ / ⌄',name:'Select course or time',text:'Use these two arrow buttons to choose a course, such as Standard (ふつう), Fast (高速), or Small batch (少量). For a timer, they change the finish time.',note:'While idle, press both arrows together to set the clock. Release at the beep, adjust the time, then wait until flashing stops.'},
  cancel: {jp:'取消/切',name:'Cancel / off',text:'Cancels an operation or turns Keep warm off. Remove all rice before ending Keep warm; do not leave it cooling slowly in the pot.',note:'If stopping cooking or cleaning, wait until the Pressure display stops flashing AND steam stops before opening. This can take about 4 minutes. Never force the lid.'},
  warm: {jp:'保温',name:'Keep warm / reheat',text:'Cooking switches to Keep warm automatically. While rice is still on Keep warm, fluff it, close the lid, then press this button to reheat it in about 5–8 minutes.',note:'It is not for reheating cold rice. Do not use Keep warm for 24 hours or more. The manual advises against it for Mixed rice, Sticky rice, Porridge, Multigrain, and Brown rice.'},
  timer: {jp:'予約',name:'Ready-at timer',text:'Press to choose timer 1 or timer 2. Set when you want the rice finished, not when cooking should start. Use the arrows, then press Cook to confirm.',note:'The clock uses 24-hour time: 18:30 means 6:30 pm. Mixed rice and Sticky rice cannot use the timer.'},
  cook: {jp:'炊飯',name:'Cook / confirm',text:'Starts the selected course. It also confirms a ready-at timer or starts the cleaning cycle after you select that function.',note:'For a normal batch, press once. A second press shortens soaking only when rice has already soaked long enough. It is not a general “cook faster” button.'}
};

const panelButtons = document.querySelectorAll('[data-key]');
panelButtons.forEach(button => {
  button.setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-controls', 'button-explanation');
  button.addEventListener('click', () => {
    panelButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const help = buttonHelp[button.dataset.key];
    document.getElementById('button-explanation').innerHTML = `<span class="eyebrow">ON YOUR COOKER / <span lang="ja">${help.jp}</span></span><h3>${help.name}</h3><p>${help.text}</p><p>${help.note}</p><a class="source" href="sources/SR-N3E.pdf#page=5">Manual pp. 8–9, 16–19 ↗</a>`;
  });
});

// Expand referenced disclosures so direct links and printing never hide instructions.
function revealHash() {
  if (!location.hash) return;
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target?.tagName === 'DETAILS') target.open = true;
}
window.addEventListener('hashchange', revealHash);
revealHash();

let printState = null;
window.addEventListener('beforeprint', () => {
  if (printState) return;
  printState = Array.from(document.querySelectorAll('details'), detail => [detail, detail.open]);
  printState.forEach(([detail]) => { detail.open = true; });
});
window.addEventListener('afterprint', () => {
  if (!printState) return;
  printState.forEach(([detail, wasOpen]) => { detail.open = wasOpen; });
  printState = null;
});
document.getElementById('print').addEventListener('click', () => window.print());

// Navigation is a set of ordinary anchors; this only adds a location cue.
if ('IntersectionObserver' in window) {
  const navLinks = Array.from(document.querySelectorAll('.topbar nav a'));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, {rootMargin:'-15% 0px -65% 0px',threshold:0});
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}

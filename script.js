const movies = [
  ["Jailer 2","1. Jailer 2","Action","😎","🔒","#c49c79"],
  ["Jana Nayagan","2. Jananayagan","Political Drama","🤝","🏛️","#dda0ae"],
  ["Karuppu","3. Karuppu","Action","😈","🔥","#9d8291"],
  ["Scene","4. Scene","Cinema Drama","🎬","🎞️","#aaaed9"],
  ["Viswa & Sons","5. Vishwanath & Sons","Family","👨‍👩‍👦","🏠","#d9adcf"],
  ["Mandaadi","6. Mandadi","Adventure","🏇","🌾","#d9b47d"],
  ["Thaai Kizhavi","7. Thaai Kezhavi","Family Comedy","👵","🌸","#edb2ca"],
  ["Modha Rathiri","8. Modha Rathiri","Thriller","🌙","🦉","#9fb7dd"],
  ["DC","9. DC","Action Drama","😎","⚡","#aebfdc"],
  ["OM","10. OM","Spiritual Drama","🧘","🪷","#b6a0d8"],
  ["Youth","11. Youth","Youth Drama","🙌","⭐","#98cfdf"],
  ["Gatta Kusthi 2","12. Gatta Kusthi 2","Comedy Action","🤼","🏆","#e9aebd"],
  ["LIK","13. LIK","Mystery","🕵️","🔍","#c5b7ed"],
  ["Meesaya Murukku 2","14. Meesaya Muruku 2","Music Comedy","🎤","🎵","#f3c46e"],
  ["Baththa","15. Baththa","Comedy","😄","🪿","#e7c275"],
  ["With Love","16. With Love","Romance","🥰","💗","#f2a9c6"],
  ["Dorothy","17. Dorothy","Fantasy","🧚","🌈","#b9b4ed"],
  ["Nooru Saami","18. Nooru Saami","Family","👋","🌼","#f2b7c9"],
  ["Makkal Kaavalan","19. Makkal Kavalan","Action","🦸","⚡","#ef9e9e"],
  ["Parasakthi","20. Parasakthi","Drama","✨","🌺","#efa1b7"]
].map(([name, file, category, reaction, decor, accent], i) => ({
  name, poster: `src/${file}.png`, category, reaction, decor, accent, srcNumber: i + 1,
  dialogue: "Iconic dialogue coming soon", transliteration: "Iconic dialogue details to be added"
}));

const dialogues = [
 [
  "சும்மா ஒரு ரெண்டு, மூணு பேர உள்ள இறக்கிட்டா, நீ மொத்தமா முடிச்சிருவியா என்ன? இங்க இருக்கறதுல, எத்தன பேரு, எனக்காக உயிர் கொடுப்பாங்கன்னு தெரியுமா உனக்கு?",
  "Summa oru rendu, moonu pera ulla irakkitta, nee mothama mudichiruviya enna? Inga irukkarathula, ethana peru, enakkaga uyir koduppaangannu theriyuma unakku?"
 ],
 [
  "சம்பவம் பண்றவன கேள்வி பட்டிருப்ப, அதுல ரெக்கார்ட் வைக்குறவன கேள்வி பட்டிருக்கியா?",
  "Sambavam panravana kelvi patruppa, adhula record vaikuravana kelvi patrukiya?"
 ],
 [
  "கொஞ்சம் நாள் இல்ல... பயம் விட்டு போச்சு!",
  "Konjam naal illa... bayam vittu pochu!"
 ],
 [
  "அப்போ உனக்கு? எனக்கு தான் மாயா இருக்காளே. மாயா.. இருப்பாளா?",
  "\"Apo Unaku?\" \"Enaku the Maya Irukale. Maya.. irupala?\""
 ],
 [
  "ஆனா.. என்மேலயும் கொஞ்சம் தப்பு இருக்கு. தப்பு மொத்தமும் உன் மேல இருந்திருந்தாலும் நான் உன் பக்கம் தான் நின்னிருப்பேன்",
  "\"Aana.. Enmelayum konjam thappu irukku\" \"Thappu mothamum un mela irunthurunthaalum na un pakkam tha ninnurupen\""
 ],
 [
  "இறங்குறது காளி டா...",
  "Eranguradhu kaali da..."
 ],
 [
  "பொழைக்கிற பொழப்புக்குத்தான் ஒரு பொம்பளைக்கு மொதல்ல சுதந்திரம் வேண்டும்!",
  "Pozhaikkura pozhappukkuthaan oru pombalaikku modhalla sudhandhiram vendum!"
 ],
 [
  "நிதிஷ்.. நிதிஷ்.. நிதிஷ்.. அந்த பேர சொல்லாத லே...",
  "Nithish.. Nithish.. Nithish.. antha peraa sollatha ley..."
 ],
 [
  "என் உயிர் போகுறதுக்கு முன்னாடி உன் உயிர் போகாது!",
  "En uyir poguradhukku munnaadi un uyir pogaadhu!"
 ],
 [
  "ஆல் டைமும் அன்பருக்கும் என் தங்கமே... எனக்காக காத்திருக்கும் என் சொந்தமே... அது போதும் விடமாட்டேன் எப்போதும் எப்போதுமே",
  "All time-um anbarukkum en thangame... Enakaaga kaathirukkum en sondhame... Athu pothum vidamatten eppothum eppothumae"
 ],
 [
  "நீ மூணு படம் தனுஷ் மாதிரி பண்ணுவ ல... அது மாதிரி பண்ணு! மூணு படம் தனுஷ் ஆ? அதுக்கு என்ன... பண்ணிடலாம்!",
  "Girl: \"Nee moonu padam Dhanush maathiri pannuva la... adhu maathiri pannu!\" Male: \"Moonu padam Dhanush ah? Adhukku enna... pannidalaam!\""
 ],
 [
  "உங்க அப்பா ஒரு ஹவுஸ் ஹஸ்பண்ட் தான்..",
  "Unga appa oru house husband tha.."
 ],
 [
  "மொதல்ல ஜாதியில ஒத்துக்கல, ஜாதகத்துல ஒத்துக்கல, வீட்டுல ஒத்துக்கல... இப்போ ஆப்-ல ஒத்துக்கலையா?",
  "Modhalla jaadhiyila othukkalai, jaadhagathula othukkalai, veettula othukkalai... ippo app-la othukkalaiya?"
 ],
 [
  "நான் ஜெயிக்கிறேனோ தோக்குறேனோ... கடைசி மூச்சு வரைக்கும் முயற்சி செய்வேன்! தோத்தாலும்... கெத்தா மீசைய முறுக்கிட்டுதான் போவேன்!",
  "Naan jeikkireno thokkureno... kadaisi moochu varaikkum muyarchi seiven! Thothaalum... getthaa meesaiya murukkittudhaan poven!"
 ],
 [
  "வேணும்னே நான் போட வைக்கலன்னா... என்கிட்ட அவ்வளவுதான் ரூவா இருந்துச்சு!",
  "Venumne naan poda vaikkalanna... enkitta avvalavudhaan roova irundhuchu!"
 ],
 [
  "உனக்கு பிடிக்கலைன்னா, நான் நேரடியாவே சொல்லிடுவேன்... நான் உன்னை கட்டாயப்படுத்தல, உண்மையா காதலிக்கிறதால தான் பண்றேன்!",
  "Unakku pidikkalainnaa, naan neradiyaave solliduven... naan unnai kattaayapaduthala, unmaiyaa kaadhalikkiradhaala dhaan panren!"
 ],
 [
  "இது அசிங்கம் இல்ல... இது ஒரு வகையான அழகு.",
  "Idhu asingam illa... idhu oru vagaiyaana azhagu."
 ],
 [
  "ஒரு செருப்பு அந்து போனா, நல்ல செருப்புக்கும் தண்டனை.",
  "Oru seruppu andhu pona, nalla seruppukkum thandanai."
 ],
 [
  "பெயரை சொல்லாமலே மக்களுக்கு புரிஞ்சிடுச்சு...",
  "Peyarai sollaamale makkalukku purinjiduchu..."
 ],
 [
  "இது வெறும் வசனம் இல்ல, ஒரு குரல்!",
  "Idhu verum vasanam illa, oru kural!"
 ]
];
movies.forEach((m, i) => [m.dialogue, m.transliteration] = dialogues[i]);

const grid = document.querySelector("#movie-grid");
const explored = new Set();
const slugify = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function renderMovies() {
  grid.innerHTML = movies.map((movie, i) => `
    <article class="movie-row" id="${slugify(movie.name)}" style="--accent:${movie.accent}">
      <button class="poster" type="button" aria-label="Highlight the ${movie.name} dialogue">
        <img src="${movie.poster}" alt="${movie.name} Chibi poster" loading="${i < 2 ? "eager" : "lazy"}">
      </button>
      <div class="talk">
      <div class="quote">
        <h3>${movie.name}</h3>
        <p class="dialogue-english">${movie.transliteration}</p>
        <p class="dialogue-tamil">${movie.dialogue}</p>
      </div>
      </div>
    </article>`).join("");
  document.querySelector("#hero-orbit").innerHTML = [movies[1], movies[11], movies[8]]
    .map(m => `<div class="orbit-card"><img src="${m.poster}" alt=""></div>`).join("");
}

function bindInteractions() {
  document.querySelectorAll(".movie-row").forEach((row, i) => {
    row.querySelector(".poster").onclick = () => {
      document.querySelector(".quote.lit")?.classList.remove("lit");
      row.querySelector(".quote").classList.add("lit");
      explored.add(i);
      document.querySelector("#explored-count").textContent = explored.size;
    };
  });
  document.querySelector("#explore-button").onclick = () => document.querySelector("#gallery").scrollIntoView({ behavior: "smooth" });
  const top = document.querySelector("#back-to-top");
  window.addEventListener("scroll", () => top.classList.toggle("show", scrollY > innerHeight), { passive: true });
  top.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  const observer = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); }
  }), { threshold: .15 });
  document.querySelectorAll(".movie-row").forEach(row => observer.observe(row));
}

// Quiz: each row is [question, correct answer, wrong, wrong, wrong]. Options are shuffled on screen.
const quizzes = [[["Who plays the lead role in Jailer 2?","Rajinikanth","Vijay","Kamal Haasan","Ajith Kumar"],["Who directed Jailer 2?","Nelson Dilipkumar","Lokesh Kanagaraj","Karthik Subbaraj","Atlee"],["Who composed the music for Jailer 2?","Anirudh Ravichander","A. R. Rahman","Santhosh Narayanan","D. Imman"],["Which actor appears in Jailer 2 alongside Rajinikanth?","S. J. Suryah","Sivakarthikeyan","Dhanush","Suriya"],["Which production company is associated with Jailer 2?","Sun Pictures","Lyca Productions","Dream Warrior Pictures","Red Giant Movies"]],
[["Who plays the lead role in Jana Nayagan?","Vijay","Ajith Kumar","Rajinikanth","Suriya"],["Who directed Jana Nayagan?","H. Vinoth","Nelson Dilipkumar","Atlee","Lokesh Kanagaraj"],["Which Bollywood actor plays an important role in Jana Nayagan?","Bobby Deol","Shah Rukh Khan","Salman Khan","Ranveer Singh"],["Which actress stars alongside Vijay in Jana Nayagan?","Pooja Hegde","Rashmika Mandanna","Trisha","Nayanthara"],["Which production house produced Jana Nayagan?","KVN Productions","Sun Pictures","AGS Entertainment","Lyca Productions"]],
[["Who plays the lead role in Karuppu?","Suriya","Karthi","Dhanush","Vikram"],["Who directed Karuppu?","RJ Balaji","Lokesh Kanagaraj","Sudha Kongara","Karthik Subbaraj"],["Who composed the music for Karuppu?","Sai Abhyankkar","Anirudh Ravichander","G. V. Prakash Kumar","Harris Jayaraj"],["Which actress plays a prominent role in Karuppu?","Trisha","Keerthy Suresh","Sai Pallavi","Priya Bhavani Shankar"],["Which production company produced Karuppu?","Dream Warrior Pictures","2D Entertainment","Mythri Movie Makers","Sithara Entertainments"]],
[["Who directed the 2026 Tamil film Scene?","Jithu Madhavan","Nelson Dilipkumar","Venky Atluri","RJ Balaji"],["Who plays the lead role in Scene?","Suriya","Vijay Sethupathi","Karthi","Madhavan"],["Which actress stars opposite Suriya in Scene?","Nazriya Nazim","Mamitha Baiju","Trisha","Anaswara Rajan"],["Who composed the music for Scene?","Sushin Shyam","Sai Abhyankkar","Anirudh Ravichander","G. V. Prakash Kumar"],["Which production companies are associated with Scene?","Zhagaram Studios and 2D Entertainment","Sun Pictures and Lyca Productions","Dream Warrior Pictures and AGS Entertainment","Red Giant Movies and Sithara Entertainments"]],
[["Who plays the lead character Sanjay Vishwanath?","Suriya","Dhanush","Karthi","Vikram"],["Who directed Vishwanath & Sons?","Venky Atluri","Sudha Kongara","Vamshi Paidipally","H. Vinoth"],["Which actress plays a prominent role alongside Suriya?","Mamitha Baiju","Nayanthara","Sai Pallavi","Krithi Shetty"],["Who composed the music for Vishwanath & Sons?","G. V. Prakash Kumar","Anirudh Ravichander","Harris Jayaraj","Yuvan Shankar Raja"],["Which production banner is associated with the film?","Sithara Entertainments","Sun Pictures","Dream Warrior Pictures","Avni Movies"]],
[["Who plays the lead role in Mandaadi?","Soori","Vishnu Vishal","Sasikumar","Kavin"],["Who directed Mandaadi?","Mathimaran Pugazhendhi","Chella Ayyavu","Mari Selvaraj","Pradeep Ranganathan"],["Who composed the music for Mandaadi?","G. V. Prakash Kumar","D. Imman","Anirudh Ravichander","Santhosh Narayanan"],["Which actress plays an important role in Mandaadi?","Mahima Nambiar","Trisha","Keerthy Suresh","Aishwarya Rajesh"],["What is the main sporting setting of Mandaadi?","Traditional boat racing","Cricket","Football","Kabaddi"]],
[["Who plays the central character in Thaai Kizhavi?","Radhika Sarathkumar","Ramya Krishnan","Revathi","Khushbu"],["Who directed Thaai Kizhavi?","Sivakumar Murugesan","Balaji Tharaneetharan","C. S. Amudhan","Pandiraj"],["What is the central character's occupation in the film?","Moneylender","Teacher","Doctor","Police officer"],["Which genre best describes Thaai Kizhavi?","Comedy drama","Science fiction","Sports thriller","Historical action"],["Who composed the music for Thaai Kizhavi?","Nivas K. Prasanna","A. R. Rahman","Sean Roldan","Anirudh Ravichander"]],
[["Who directed Modha Rathiri?","Raja Karuppasamy","Karthik Subbaraj","Jithu Madhavan","Lokesh Kanagaraj"],["Who plays Maruthanayagam in the film?","Rishikanth","Chetan","Bagavathi Perumal","R. Madhavan"],["Who plays Muthuselvi?","Anishma Anilkumar","Shelly Kishore","Swasika","Anaswara Rajan"],["Which actor plays the character Poosari?","Chetan","Rishikanth","Sathyaraj","Singampuli"],["Which production company is associated with Modha Rathiri?","Mythri Movie Makers","Sun Pictures","AGS Entertainment","Dream Warrior Pictures"]],
[["Who directed DC?","Arun Matheswaran","H. Vinoth","Karthik Subbaraj","Vetrimaaran"],["Which filmmaker and actor is associated with DC?","Lokesh Kanagaraj","Atlee","Pradeep Ranganathan","Nelson Dilipkumar"],["Which actress plays Chandra?","Wamiqa Gabbi","Trisha","Mamitha Baiju","Sai Pallavi"],["Which production company produced DC?","Sun Pictures","Lyca Productions","Red Giant Movies","2D Entertainment"],["Which of these actors is also associated with DC?","Sanjana Krishnamoorthy","Nayanthara","Aishwarya Lekshmi","Priya Bhavani Shankar"]],
[["What does OM stand for in the film's title?","Operation Mole","Operation Mission","Operation Master","Operation Matrix"],["Who directed OM: Operation Mole?","Rajkumar Periasamy","Lokesh Kanagaraj","Nelson Dilipkumar","Sudha Kongara"],["Which actor plays the lead role in the film?","Dhanush","Sivakarthikeyan","Vijay Sethupathi","Karthi"],["Which actress plays an important role in OM: Operation Mole?","Sai Pallavi","Trisha","Keerthy Suresh","Anaswara Rajan"],["What is the central mission in the film?","Exposing a red sandalwood smuggling network","Winning a sports championship","Solving a treasure hunt","Building a business empire"]],
[["Who plays the lead role in Youth?","Ken Karunas","Kavin","Ashok Selvan","Harish Kalyan"],["Who directed Youth?","Ken Karunas","Pradeep Ranganathan","Madhan","Cibi Chakaravarthi"],["Which genre best describes Youth?","Youth-oriented romantic comedy","Horror","Historical drama","Crime thriller"],["Which actor is associated with the film Youth?","Ken Karunas","Rajinikanth","Ajith Kumar","Vikram"],["Which age group is most closely associated with the film's central theme?","Childhood and school-age youth","Retired professionals","Historical rulers","Military veterans"]],
[["Who plays the lead role in Gatta Kusthi 2?","Vishnu Vishal","Soori","Sasikumar","Kavin"],["Who directed Gatta Kusthi 2?","Chella Ayyavu","Nelson Dilipkumar","H. Vinoth","RJ Balaji"],["Which actress reprises a prominent role in the film?","Aishwarya Lekshmi","Trisha","Sai Pallavi","Mamitha Baiju"],["Which sport is central to the film's title and theme?","Wrestling","Boxing","Cricket","Football"],["Which production company is associated with Gatta Kusthi 2?","Vels Film International","Sun Pictures","Dream Warrior Pictures","Lyca Productions"]],
[["What does LIK stand for?","Love Insurance Kompany","Love Is Kind","Life Insurance Kingdom","Love In Kerala"],["Who directed Love Insurance Kompany?","Vignesh Shivan","Atlee","Lokesh Kanagaraj","Pradeep Ranganathan"],["Who plays the lead role in LIK?","Pradeep Ranganathan","Sivakarthikeyan","Kavin","Ashok Selvan"],["Which actress stars opposite the lead actor?","Krithi Shetty","Trisha","Nayanthara","Keerthy Suresh"],["Which music director composed the soundtrack?","Anirudh Ravichander","A. R. Rahman","Yuvan Shankar Raja","D. Imman"]],
[["Who plays the lead role in Meesaya Murukku 2?","Hiphop Tamizha","Vijay","Dhanush","Karthi"],["Who directed Meesaya Murukku 2?","Hiphop Tamizha","Sundar C.","Madhan","Vignesh Shivan"],["Which music personality is closely associated with the film?","Hiphop Tamizha","Anirudh Ravichander","Santhosh Narayanan","Harris Jayaraj"],["Which actress is part of the film's cast?","Ketika Sharma","Nayanthara","Trisha","Aishwarya Rajesh"],["Which production company is associated with Meesaya Murukku 2?","Avni Movies","Sun Pictures","2D Entertainment","Dream Warrior Pictures"]],
[["Who plays the lead role in Baththa?","Vijay Sethupathi","Dhanush","Suriya","Karthi"],["Who directed Baththa?","Balaji Tharaneetharan","RJ Balaji","H. Vinoth","Nelson Dilipkumar"],["Which actress stars alongside Vijay Sethupathi?","Lijomol Jose","Sai Pallavi","Trisha","Keerthy Suresh"],["Which production company is associated with Baththa?","A for Apple Studios","Sun Pictures","Lyca Productions","Sithara Entertainments"],["Which of these actors is the lead performer in Baththa?","Vijay Sethupathi","Rajinikanth","Ajith Kumar","Sivakarthikeyan"]],
[["Who plays the lead role in With Love?","Abishan Jeevinth","Kavin","Harish Kalyan","Ashok Selvan"],["Who directed With Love?","Madhan","Vignesh Shivan","Pradeep Ranganathan","Cibi Chakaravarthi"],["Which actress plays Monisha?","Anaswara Rajan","Mamitha Baiju","Krithi Shetty","Aishwarya Lekshmi"],["How do Sathya and Monisha initially reconnect?","Through a blind date arranged by his sister","Through a business meeting","At a sports competition","Through a police investigation"],["What connects Sathya and Monisha?","They attended the same school","They worked at the same hospital","They grew up in different countries","They are childhood neighbours from another city"]],
[["Who plays the lead role in Dorothy?","Keerthy Suresh","Trisha","Nayanthara","Sai Pallavi"],["Who directed Dorothy?","Karthik Subbaraj","Nelson Dilipkumar","RJ Balaji","Sudha Kongara"],["Which actor plays an important role alongside Keerthy Suresh?","Sananth","Vijay","Suriya","Dhanush"],["Which social theme is explored in Dorothy?","Patriarchy and the agency of women","Space exploration","Professional cricket","Ancient kingdoms"],["Which production company is associated with Dorothy?","Dhammam Films","Sun Pictures","Lyca Productions","AGS Entertainment"]],
[["Which actress plays Selvi in Nooru Saami?","Swasika","Trisha","Keerthy Suresh","Mamitha Baiju"],["Which central relationship is explored through Selvi's character?","A single mother and her family","A police officer and a criminal","A coach and an athlete","A businesswoman and her employees"],["Which actor is associated with Nooru Saami?","Vijay Antony","Rajinikanth","Ajith Kumar","Suriya"],["Which genre best fits a film centred on the emotional journey of a single mother?","Family drama","Science fiction","Sports documentary","Fantasy adventure"],["What is the main character's name played by Swasika?","Selvi","Maya","Monisha","Chandra"]],
[["What does the Tamil title Makkal Kavalan mean?","People's Guardian","People's Teacher","People's Friend","People's Leader"],["Which genre would best suit a film titled Makkal Kavalan?","Social action drama","Musical fantasy","Space adventure","Romantic comedy"],["Which language is Makkal Kavalan associated with?","Tamil","Telugu","Malayalam","Kannada"],["Which word in the title refers to the people?","Makkal","Kavalan","Saami","Rathiri"],["Which word in the title means guardian or protector?","Kavalan","Makkal","Youth","With Love"]],
[["Who directed Parasakthi?","Sudha Kongara","Lokesh Kanagaraj","Atlee","Nelson Dilipkumar"],["Which actor plays a lead role in Parasakthi?","Sivakarthikeyan","Vijay Sethupathi","Ajith Kumar","Kavin"],["Which actress stars in Parasakthi?","Sreeleela","Trisha","Nayanthara","Aishwarya Lekshmi"],["Which actor plays an important role alongside Sivakarthikeyan?","Atharvaa","Suriya","Vikram","Dhanush"],["Which production company produced Parasakthi?","Dawn Pictures","Sun Pictures","Dream Warrior Pictures","Mythri Movie Makers"]]];

// Paste your website address here after you put the page online
const SITE_URL = "";

let scores = {};
try { scores = JSON.parse(localStorage.getItem("chibi-scores")) || {}; } catch {}

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function setupQuiz() {
  const box = document.createElement("dialog");
  box.className = "quiz";
  document.body.appendChild(box);
  box.addEventListener("close", () => document.body.classList.remove("loading"));

  document.querySelectorAll(".movie-row").forEach((row, i) => {
    const movie = movies[i], key = movie.srcNumber;
    const play = document.createElement("button");
    play.type = "button";
    play.className = "play";
    const points = document.createElement("span");
    points.className = "points";
    row.querySelector(".quote").append(play, points);
    const show = () => {
      const done = key in scores;
      play.textContent = done ? "Play again" : "Play quiz";
      points.textContent = done ? `Your points: ${scores[key]} / 5` : "";
    };
    show();

    play.onclick = () => {
      let n = 0, total = 0;
      box.style.setProperty("--accent", movie.accent);
      const frame = html => {
        box.innerHTML = `<button class="close" type="button" aria-label="Close quiz">✕</button><h3>${movie.name}</h3>${html}`;
        box.querySelector(".close").onclick = () => box.close();
      };
      const ask = () => {
        const [question, answer, ...wrong] = quizzes[i][n];
        const options = shuffle([answer, ...wrong]);
        frame(`<small>Question ${n + 1} of 5 · Points ${total}</small><p>${question}</p>
          <div class="options">${options.map(o => `<button type="button">${o}</button>`).join("")}</div>
          <button class="next" type="button" hidden>${n < 4 ? "Next question" : "See my points"}</button>`);
        const buttons = [...box.querySelectorAll(".options button")];
        const next = box.querySelector(".next");
        buttons.forEach((button, k) => button.onclick = () => {
          const right = options[k] === answer;
          if (right) total++;
          buttons.forEach((b, j) => { b.disabled = true; if (options[j] === answer) b.classList.add("right"); });
          if (!right) button.classList.add("wrong");
          box.querySelector("small").textContent = `${right ? "Correct!" : "Not this one."} Points ${total}`;
          next.hidden = false;
          next.focus();
        });
        next.onclick = () => (++n < 5 ? ask() : finish());
      };
      const share = () => {
        frame(`<p>Challenge your friends!</p>
          <input class="player" maxlength="30" placeholder="Enter your name" aria-label="Your name">
          <div class="options">
            <button type="button" data-app="whatsapp">Share on WhatsApp</button>
            <button type="button" data-app="instagram">Share on Instagram</button>
            <button type="button" data-app="snapchat">Share on Snapchat</button>
          </div><small class="status" role="status"></small>`);
        const input = box.querySelector(".player"), status = box.querySelector(".status");
        try { input.value = localStorage.getItem("chibi-name") || ""; } catch {}
        box.querySelectorAll("[data-app]").forEach(button => button.onclick = async () => {
          const name = input.value.trim();
          if (!name) { status.textContent = "Type your name first."; input.focus(); return; }
          try { localStorage.setItem("chibi-name", name); } catch {}
          const base = SITE_URL || (location.protocol.startsWith("http") ? location.href.split("#")[0] : "");
          const message = `${name} scored ${scores[key]}/5 in the ${movie.name} quiz! Can you beat it?` +
            (base ? ` Play here: ${base}#${slugify(movie.name)}` : "");
          const app = button.dataset.app;
          if (app === "whatsapp") { window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank"); return; }
          // Instagram and Snapchat do not accept ready-made text from a website, so copy it for pasting
          const url = app === "instagram" ? "https://www.instagram.com/direct/inbox/" : "https://web.snapchat.com/";
          const tab = window.open("", "_blank");
          try {
            await navigator.clipboard.writeText(message);
            status.textContent = "Message copied. Paste it in your chat.";
            if (tab) tab.location = url;
          } catch {
            tab?.close();
            status.textContent = `Copy this and send it: ${message}`;
          }
        });
      };
      const finish = () => {
        scores[key] = total;
        try { localStorage.setItem("chibi-scores", JSON.stringify(scores)); } catch {}
        show();
        frame(`<p class="result">${total} / 5</p><p>${total === 5 ? "Perfect score!" : total >= 3 ? "Nicely done!" : "Give it another try!"}</p>
          <div class="options"><button class="share" type="button">Share with friends</button><button class="again" type="button">Play again</button></div>`);
        box.querySelector(".share").onclick = share;
        box.querySelector(".again").onclick = () => play.onclick();
      };
      ask();
      if (!box.open) box.showModal();
      document.body.classList.add("loading"); // stops the page scrolling behind the overlay
    };
  });
}

function setupCursor() {
  if (!matchMedia("(pointer:fine)").matches) return;
  const dot = document.querySelector(".cursor-dot"), ring = document.querySelector(".cursor-ring");
  document.addEventListener("mousemove", e => {
    dot.style.opacity = ring.style.opacity = "1";
    dot.style.transform = `translate(${e.clientX - 3}px,${e.clientY - 3}px)`;
    ring.animate({ transform: `translate(${e.clientX - 15}px,${e.clientY - 15}px)` }, { duration: 220, fill: "forwards" });
  });
}

document.body.classList.add("loading");
renderMovies();
bindInteractions();
setupQuiz();
setupCursor();
// A shared link opens at that movie
if (location.hash) setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: "center" }), 1000);
// Hide the loader after a short moment, even if some images are slow
setTimeout(() => {
  document.querySelector("#loader").classList.add("done");
  document.body.classList.remove("loading");
}, 900);

// === FOTOĞRAF VE İPUCU VERİLERİ ===
const stages = [
  {
    id: 0,
    image: "images/1.jpeg",
    caption: "İlk çiçek, ilk bekleyiş… Sen gelene kadar zaman bile heyecanla titriyordu.",
    story:
      "O gün, elimde sana aldığım ilk çiçekle beklerken, aslında sadece seni değil; birlikte yaşayacağımız tüm anları bekliyordum. Her adım sesinde kalbim biraz daha hızlanıyordu.",
  },
  {
    id: 1,
    image: "images/2.jpeg",
    caption: "Yağmurdan sırılsıklam, kalbimizden tamamen emin olduğumuz ilk gün.",
    story:
      "Kadıköy Moda’daki o kahvede, dışarıda yağmur yağarken içimde sadece senin ismin yankılanıyordu. “Benimle çıkar mısın?” dediğim an, tüm gürültü sustu; geriye sadece sen ve cevabın kaldı.",
    clue: {
      id: "ipucu1",
      question:
        "Dedektif, o günün tarihini hatırlıyor musun? 2025 Ekim kaçtı? Sadece günü yaz.",
      answer: "27",
    },
  },
  {
    id: 2,
    image: "images/3.jpeg",
    caption: "Yine o kafede, sen telefonda konuşurken bile gözüm hep sende kaldı.",
    story:
      "O kafede, sen telefonda ailenle konuşurken, ben uzaktan seni izliyordum. Ses tonundan, mimiklerinden, gülüşünden… O an bile gözümü senin güzelliğinden alamıyordum.",
  },
  {
    id: 3,
    image: "images/4.jpeg",
    caption: "Galata’da bir masa, ama fonda görünmeyen şey: birlikte kurduğumuz hayaller.",
    story:
      "Galata Kulesi’ne bu kadar yakın olup da kadrajda görünmemesi… Aslında güzel bir tesadüf. Çünkü o fotoğrafta benim için asıl manzara sendin.",
  },
  {
    id: 4,
    image: "images/5.jpeg",
    caption: "Haliç’te rüzgâr eserken, içimden geçen tek şey seninle hep yan yana olmaktı.",
    story:
      "Köprünün üstünde, şehrin ışıkları suya vururken, elimde senin elin… O an anladım: Bazı köprüler sadece iki yakayı değil, iki kalbi de birleştiriyor.",
    clue: {
      id: "ipucu2",
      question:
        "Bu köprünün altında hangi su akıyordu, hatırlıyor musun? Sadece yerin adını, küçük harfle yaz.",
      answer: "haliç",
    },
  },
  {
    id: 5,
    image: "images/6.jpeg",
    caption: "FinBot’un ilk fuarında, standımdan çok senin gurur dolu bakışın önemliydi.",
    story:
      "Florya’daki fuarda, kalabalığın arasında bir anda seni görünce içimden “İyi ki yanımdasın.” dedim. O standın arkasında ben vardım ama en büyük motivasyonum sendin.",
  },
  {
    id: 6,
    image: "images/7.jpeg",
    caption: "Metro yolculukları bile, yanımda sen varken eve dönüş değil, eve varıştı.",
    story:
      "Seni yurda bırakırken metronun o klasik anonsları bile arka planda kayboluyor, sadece sohbetimiz kalıyordu. O günlerin yorgunluğu bile senle güzeldi.",
  },
  {
    id: 7,
    image: "images/8.jpeg",
    caption: "Friends işbirliği, iki figür, sonsuz sohbet ve kalbimi çalan o kazak.",
    story:
      "Burger King’deki Friends figürlerini almak için gittiğimizde, hangi karakteri daha çok sevdiğimizi tartışırken aslında ikimiz de biliyorduk: En sevdiğimiz şey, aynı sahnelere aynı anda gülmekti.",
    clue: {
      id: "ipucu3",
      question:
        "Peki dedektif, o dizide en sevdiğin çift hangisiydi? İkisini de bitişik ve küçük harfle yaz.",
      answer: "joeyrachel",
    },
  },
  {
    id: 8,
    image: "images/9.jpeg",
    caption: "Muhabbet Ocakbaşı’nın aynasında, arkamızda ailemin sıcaklığı, önümüzde ikimiz.",
    story:
      "Babamla tanıştığın o akşam, çıkışta aynadan çektiğimiz fotoğrafta üç şey vardı: Sen, ben ve arkamızda “artık bizdensin” diyen bir ev sıcaklığı.",
  },
  {
    id: 9,
    image: "images/10.jpeg",
    caption: "Jazz club hayali ertelendi ama yağmur altında kurduğumuz hayaller hiç ertelenmedi.",
    story:
      "30 Aralık 2025… Jazz club’a gidemesek de deli gibi yağan yağmurun altında verdiğimiz karar şuydu: “Mekanlar değişir, planlar bozulur ama biz yan yanaysak hepsi güzel.”",
  },
  {
    id: 10,
    image: "images/11.jpeg",
    caption: "Yılın ilk karı, yanağına düşen ilk öpücükle birleşti.",
    story:
      "Üstümüze yağarken eriyen kar taneleri, içimde büyüyen hislerin yanında çok masum kalıyordu. Yanağına kondurduğum o küçük öpücük ise benim için kocaman bir söz gibiydi.",
  },
  {
    id: 11,
    image: "images/12.jpeg",
    caption: "Tavla tahtasında taşlar, kalbimde duygular kadar hızlı diziliyordu.",
    story:
      "İlk kez tavla oynadığımızda, hiç acımadan 5–0 yenmiştim seni. Ama aslında içimden, her elde sen kazansan da olur diye geçiriyordum. Yine de skoru hâlâ hatırlıyorum… ya sen?",
    clue: {
      id: "ipucu4",
      question:
        "Dedektif, o gün seni kaç–kaç yenmiştim? Skoru, sadece sayıyı yazarak hatırla.",
      answer: "50",
    },
  },
  {
    id: 12,
    image: "images/13.jpeg",
    caption: "Yarım kalan kalplerin, tek bir karede tamamlandığı an.",
    story:
      "Senin çektiğin o fotoğrafta, elimle yaptığım yarım kalbi senin elin tamamlıyordu. O gün anladım: Tek başına eksik görünen her şey, seninle tamamlanıyor.",
  },
  {
    id: 13,
    image: "images/14.jpeg",
    caption: "Farklı bir masa, defalarca seçtiğimiz ama her seferinde yeniden heyecanlandığımız yer.",
    story:
      "Sürekli gittiğimiz o kafe… Farklı köşelerde, farklı masalarda, farklı günlerde oturduk ama hissimiz hep aynıydı: “İyi ki yine buradayız.” Dedektif, bu mekânın adını unutmadın, değil mi?",
    clue: {
      id: "ipucu5",
      question:
        "Sürekli gittiğimiz o kafenin adı neydi? Küçük harfle ve sade yaz.",
      answer: "nevada",
    },
  },
  {
    id: 14,
    image: "images/15.jpeg",
    caption: "Toplantı bittiğinde sen ayağa kalktın... O an benim için zaman durdu ve sadece sen kaldın.",
    story:
      "Online staj toplantın sona erdiğinde, sandalyeden kalkıp bana doğru döndüğün o anı hiç unutamıyorum. Omuzlarından bir yük kalkmışçasına rahatlaman ve göz göze geldiğimizde yüzüne yayılan o eşsiz huzur... İşte o an, seninle geçen her saniyenin ne kadar kıymetli olduğunu bir kez daha anladım. Sen benim en güzel manzaram, en derin huzurumsun.",
  },
  {
    id: 15,
    image: "images/16.jpeg",
    caption: "Duvara yaslanmış küçük bir çocuk, yıllar sonra seni bulacağını bilmiyordu.",
    story:
      "Bu fotoğrafta, 7–8 yaşındayım. Laptop kamerasını açıp kendi kendime gülerken, gelecekte seninle böyle bir hikâye yaşayacağımı bilmiyordum. Ama sanki o gün bile kader arkadan gülümsüyordu.",
  },
  {
    id: 16,
    image: "images/17.jpeg",
    caption: "Küçük bir koltuk, arkasında yatak… Ama benim için kocaman bir dünya: senin çocukluğun.",
    story:
      "4–5 yaşındaki halinle o sandalyede otururken, arkasındaki yatak belki oyun alanındı. Şimdi ise sen, benim tüm hayatımın en güzel oyunu: birlikte yazdığımız bu hikâye.",
  },
];

const CLUE_COUNT = stages.filter((s) => s.clue).length;
const FINAL_CODE = "27halicjoeyrachel50nevada";

// === DOM REFERANSLARI ===
const loadingScreen = document.getElementById("loading-screen");
const appRoot = document.getElementById("app");

const stageImage = document.getElementById("stage-image");
const stageCaption = document.getElementById("stage-caption");
const stageStory = document.getElementById("stage-story");
const stageCounter = document.getElementById("stage-counter");
const clueCounter = document.getElementById("clue-counter");

const clueBlock = document.getElementById("clue-block");
const clueQuestion = document.getElementById("clue-question");
const clueAnswerInput = document.getElementById("clue-answer-input");
const clueCheckButton = document.getElementById("clue-check-button");
const clueFeedback = document.getElementById("clue-feedback");

const finalCodeBlock = document.getElementById("final-code-block");
const finalCodeInput = document.getElementById("final-code-input");
const finalCodeButton = document.getElementById("final-code-button");
const finalCodeFeedback = document.getElementById("final-code-feedback");

const romanticButton = document.getElementById("romantic-button");
const prevButton = document.getElementById("prev-button");

// === DURUM ===
let currentIndex = 0;
const solvedClues = new Set();

const romanticButtonTexts = [
  "Kalbimin derinliklerine inelim...",
  "Bir sonraki kanıt, kalbime daha da yakın.",
  "Hatıraların arasında kaybolalım sevgilim...",
  "Adım adım seni buluyorum...",
  "Bir sonraki sayfayı açalım mı?",
];

// === YARDIMCI FONKSİYONLAR ===
function setRomanticButtonText() {
  const random =
    romanticButtonTexts[Math.floor(Math.random() * romanticButtonTexts.length)];
  romanticButton.textContent = random;
}

function updateClueCounter() {
  if (!clueCounter) return;
  clueCounter.textContent = `Çözülen ipucu: ${solvedClues.size} / ${CLUE_COUNT}`;
}

function showStage(index) {
  const stage = stages[index];
  if (!stage) return;

  stageImage.src = stage.image;
  stageCaption.textContent = stage.caption;
  stageStory.textContent = stage.story;
  stageCounter.textContent = `${index + 1} / ${stages.length}`;

  // İpucu alanını hazırla
  if (stage.clue) {
    clueBlock.classList.remove("hidden");
    clueQuestion.textContent = stage.clue.question;
    clueAnswerInput.value = "";
    clueAnswerInput.disabled = solvedClues.has(stage.clue.id);

    clueFeedback.textContent = solvedClues.has(stage.clue.id)
      ? "Bu ipucunu çoktan çözdün, dedektif."
      : "";
    clueFeedback.className = "clue-feedback";
  } else {
    clueBlock.classList.add("hidden");
    clueQuestion.textContent = "";
    clueAnswerInput.value = "";
    clueFeedback.textContent = "";
    clueFeedback.className = "clue-feedback";
  }

  // Final kod alanını sadece son sahnede göster
  if (index === stages.length - 1) {
    finalCodeBlock.classList.remove("hidden");
  } else {
    finalCodeBlock.classList.add("hidden");
    finalCodeInput.value = "";
    finalCodeFeedback.textContent = "";
    finalCodeFeedback.className = "clue-feedback";
  }

  setRomanticButtonText();
  updateClueCounter();
  updatePrevButtonVisibility();
}

function updatePrevButtonVisibility() {
  if (!prevButton) return;
  if (currentIndex === 0) {
    prevButton.classList.add("hidden");
  } else {
    prevButton.classList.remove("hidden");
  }
}

function goNextStage() {
  if (currentIndex >= stages.length - 1) {
    return;
  }
  currentIndex += 1;
  showStage(currentIndex);
}

function goPrevStage() {
  if (currentIndex <= 0) {
    return;
  }
  currentIndex -= 1;
  showStage(currentIndex);
}

function handleClueCheck() {
  const stage = stages[currentIndex];
  if (!stage || !stage.clue) return;

  const raw = (clueAnswerInput.value || "").trim().toLowerCase();
  if (!raw) return;

  if (raw === stage.clue.answer.toLowerCase()) {
    solvedClues.add(stage.clue.id);
    clueFeedback.textContent = "Doğru hatırladın, kalp dedektifi.";
    clueFeedback.className = "clue-feedback success";
    clueAnswerInput.disabled = true;
  } else {
    clueFeedback.textContent =
      "Sanki bir parça eksik... Biraz daha dikkatle hatırla.";
    clueFeedback.className = "clue-feedback error";
  }

  updateClueCounter();
}

function handleFinalCodeCheck() {
  const value = (finalCodeInput.value || "").trim().toLowerCase();
  if (!value) return;

  if (value === FINAL_CODE) {
    finalCodeFeedback.textContent =
      "Dosya çözüldü. Şimdi seni kalbimin albümüne götürüyorum...";
    finalCodeFeedback.className = "clue-feedback success";

    setTimeout(() => {
      window.location.href = "album.html";
    }, 1200);
  } else {
    finalCodeFeedback.textContent =
      "Bu kombinasyon kalbimin arşivinde kayıtlı değil. İpuçlarını yeniden gözden geçir sevgilim.";
    finalCodeFeedback.className = "clue-feedback error";
  }
}

// === BAŞLANGIÇ ===
function startApp() {
  if (!loadingScreen || !appRoot) {
    console.error("DOM elements not found");
    return;
  }

  showStage(currentIndex);

  loadingScreen.style.opacity = "1";
  appRoot.classList.remove("hidden");

  setTimeout(() => {
    loadingScreen.style.transition = "opacity 0.8s ease";
    loadingScreen.style.opacity = "0";

    setTimeout(() => {
      loadingScreen.style.display = "none";
    }, 900);
  }, 1700);
}

// === EVENTLER ===
document.addEventListener("DOMContentLoaded", () => {
  if (!romanticButton) {
    console.error("Romantic button not found");
    return;
  }

  romanticButton.addEventListener("click", goNextStage);

  if (prevButton) {
    prevButton.addEventListener("click", goPrevStage);
  }

  if (clueCheckButton) {
    clueCheckButton.addEventListener("click", handleClueCheck);
  }

  if (clueAnswerInput) {
    clueAnswerInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleClueCheck();
      }
    });
  }

  if (finalCodeButton) {
    finalCodeButton.addEventListener("click", handleFinalCodeCheck);
  }

  if (finalCodeInput) {
    finalCodeInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleFinalCodeCheck();
      }
    });
  }

  startApp();
});


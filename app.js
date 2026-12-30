/* ============================================================
   NEGM ACADEMIC LIBRARY
   CINEMATIC EXPERIENCE ENGINE
============================================================ */


/* ============================================================
   GLOBAL
============================================================ */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const opening = $("#opening");
const site = $("#site");

let currentYear = null;
let currentTerm = null;
let currentSubject = null;
let currentTermIndex = 0;


/* ============================================================
   SAFE DATA READER
============================================================ */

function getLibraryData() {

  /*
    يحاول قراءة أشهر أشكال data.js
    بدون ما نغير الملف الأصلي.
  */

  if (window.libraryData) return window.libraryData;
  if (window.data) return window.data;
  if (window.NEGMDATA) return window.NEGMDATA;

  return {
    years: []
  };
}

const library = getLibraryData();


/* ============================================================
   GSAP
============================================================ */

const gs = window.gsap;
if (gs && window.ScrollToPlugin) gs.registerPlugin(window.ScrollToPlugin);


/* ============================================================
   CURSOR LIGHT
============================================================ */

const cursor = $(".cursor-glow");

if (window.innerWidth > 700) {

  window.addEventListener("mousemove", (e) => {

    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
    cursor.style.opacity = "1";

  });

}


/* ============================================================
   OPENING
============================================================ */

function playOpening() {

  if (!gs) {
    finishOpening();
    return;
  }

  const tl = gs.timeline({
    defaults: {
      ease: "power3.inOut"
    }
  });


  /*
    RESET
  */

  gs.set(".opening-space", {
    scale: 1.5,
    rotationX: 0,
    rotationY: 0
  });

  gs.set(".origin-point", {
    opacity: 0,
    scale: 0
  });

  gs.set(".opening-grid", {
    opacity: 0
  });

  gs.set(".construction", {
    opacity: 0,
    scaleX: 0
  });

  gs.set(".construction-circle", {
    opacity: 0,
    scale: .2
  });

  gs.set(".n-stage", {
    opacity: 0,
    scale: .2,
    rotationX: 22,
    rotationY: -15
  });

  gs.set(".n-main path", {
    strokeDasharray: 2200,
    strokeDashoffset: 2200
  });

  gs.set(".n-depth path", {
    opacity: 0
  });

  gs.set(".energy-beam", {
    opacity: 0,
    x: -1100
  });

  gs.set(".opening-wordmark", {
    opacity: 0,
    scale: .75
  });

  gs.set(".opening-subtitle", {
    opacity: 0,
    y: 20
  });

  gs.set(".opening-counter", {
    opacity: 0
  });


  /* ========================================================
     01 — VOID
  ======================================================== */

  tl.to(".opening-space", {
    scale: 1,
    duration: 1.2,
    ease: "power4.out"
  });


  /* ========================================================
     02 — POINT
  ======================================================== */

  tl.to(".origin-point", {
    opacity: 1,
    scale: 1,
    duration: .35,

    boxShadow:
      "0 0 8px white, 0 0 25px #1557ff, 0 0 70px #1557ff"
  });


  tl.to(".origin-point", {
    scale: 12,
    opacity: .35,
    duration: .7,
    ease: "power2.out"
  });


  /* ========================================================
     03 — ARCHITECTURE EMERGES
  ======================================================== */

  tl.to(".opening-grid", {
    opacity: .7,
    duration: .7
  }, "-=.3");

  tl.to(".construction", {
    opacity: 1,
    scaleX: 1,
    duration: .8,
    stagger: .12
  }, "-=.4");

  tl.to(".construction-circle", {
    opacity: 1,
    scale: 1,
    duration: 1
  }, "-=.6");


  /* ========================================================
     04 — N ENTERS FROM DEPTH
  ======================================================== */

  tl.to(".n-stage", {
    opacity: 1,
    scale: .72,
    rotationX: 8,
    rotationY: -5,
    duration: 1.2,
    ease: "power4.out"
  });


  /* ========================================================
     N DRAW
  ======================================================== */

  tl.to(".n-depth path", {
    opacity: 1,
    duration: .4,
    stagger: .08
  });

  tl.to(".n-main path", {
    strokeDashoffset: 0,
    duration: 1.5,
    stagger: .18,
    ease: "power2.inOut"
  }, "-=.3");


  /* ========================================================
     05 — LIGHT BEAM
  ======================================================== */

  tl.set(".energy-beam", {
    opacity: 1,
    x: -1100
  });

  tl.to(".energy-beam", {
    x: 1100,
    duration: 1.25,
    ease: "power2.inOut"
  });


  /*
    ثانية أقصر من الشعاع
    عشان الإحساس يبقى حي مش static
  */

  tl.to(".energy-beam", {
    x: -900,
    duration: .8,
    ease: "power3.inOut"
  });

  tl.to(".energy-beam", {
    x: 900,
    duration: .9,
    ease: "power2.inOut"
  });


  /* ========================================================
     06 — N FLARES
  ======================================================== */

  tl.to(".n-main path", {
    filter:
      "drop-shadow(0 0 5px white) drop-shadow(0 0 25px #1557ff) drop-shadow(0 0 65px rgba(21,87,255,.95))",
    duration: .25
  });

  tl.to(".n-main path", {
    filter:
      "drop-shadow(0 0 3px white) drop-shadow(0 0 12px #1557ff) drop-shadow(0 0 30px rgba(21,87,255,.8))",
    duration: .6
  });


  /* ========================================================
     07 — CAMERA DIVE
  ======================================================== */

  tl.to(".opening-space", {
    scale: 4.5,
    rotationX: -5,
    rotationY: 5,
    duration: 1.4,
    ease: "power4.in"
  });

  tl.to(".n-stage", {
    scale: 1.3,
    duration: 1.2,
    ease: "power4.in"
  }, "<");


  /* ========================================================
     08 — NEGM
  ======================================================== */

  tl.set(".n-stage", {
    opacity: 0
  });

  tl.to(".opening-wordmark", {
    opacity: 1,
    scale: 1,
    duration: .9,
    ease: "power4.out"
  });

  tl.to(".opening-wordmark", {
    filter:
      "drop-shadow(0 0 18px rgba(21,87,255,.2))",
    duration: .3
  });


  /* ========================================================
     09 — SUBTITLE
  ======================================================== */

  tl.to(".opening-subtitle", {
    opacity: 1,
    y: 0,
    duration: .7
  });


  tl.to(".opening-counter", {
    opacity: 1,
    duration: .5
  });


  /* ========================================================
     10 — FINAL PULL BACK
  ======================================================== */

  tl.to(".opening-space", {
    scale: .9,
    duration: 1,
    ease: "power3.out"
  });


  /* ========================================================
     11 — TRANSITION TO SITE
  ======================================================== */

  tl.to(".opening", {
    opacity: 0,
    duration: 1.1,
    ease: "power2.inOut",

    onComplete: finishOpening
  });

}


function finishOpening() {

  opening.style.display = "none";

  site.classList.remove("hidden");

  document.body.style.overflowY = "auto";

  animateHero();

}


/* ============================================================
   HERO
============================================================ */

function animateHero() {

  if (!gs) return;

  const tl = gs.timeline();

  gs.from(".hero-image", {
    scale: 1.28,
    duration: 2.2,
    ease: "power4.out"
  });

  gs.from(".hero-frame", {
    scale: 1.25,
    opacity: 0,
    duration: 1.5,
    stagger: .2,
    ease: "power3.out"
  });

  gs.from(".hero-circle", {
    scale: .2,
    opacity: 0,
    duration: 1.3,
    ease: "power4.out"
  });

  gs.from(".eyebrow", {
    y: 35,
    opacity: 0,
    duration: .8,
    delay: .3
  });

  gs.from(".hero h1 span", {
    yPercent: 110,
    opacity: 0,
    duration: 1.1,
    stagger: .15,
    ease: "power4.out",
    delay: .45
  });

  gs.from(".hero-content p", {
    y: 25,
    opacity: 0,
    duration: .8,
    delay: .8
  });

  gs.from(".explore-button", {
    y: 20,
    opacity: 0,
    duration: .7,
    delay: 1
  });

}


/* ============================================================
   HERO PARALLAX
============================================================ */

window.addEventListener("scroll", () => {

  const hero = $("#hero");

  if (!hero) return;

  const rect = hero.getBoundingClientRect();

  const progress =
    Math.max(
      -1,
      Math.min(
        1,
        -rect.top / window.innerHeight
      )
    );

  const image = $(".hero-image");

  if (image) {

    image.style.transform =
      `scale(${1.12 + progress * .12})
       translate3d(0, ${progress * -50}px, 0)`;

  }

  $$(".hero-frame").forEach((frame, i) => {

    frame.style.transform =
      `rotate(${-4 + progress * (i ? 3 : -2)}deg)
       translate3d(${progress * (i ? -50 : 40)}px,0,0)`;

  });

});


/* ============================================================
   YEARS DATA
============================================================ */

function getYears() {

  let years = library.years || [];

  if (!Array.isArray(years)) {

    if (typeof years === "object") {
      years = Object.values(years);
    } else {
      years = [];
    }

  }

  return years;
}


/* ============================================================
   YEARS RENDER
============================================================ */

function renderYears() {

  const years = getYears();

  const fallbackYears = [
    {
      number: "01",
      title: "FIRST YEAR",
      description:
        "Foundation, drawing, design and the first steps into architectural thinking.",
      image: "images/year1.jpg"
    },
    {
      number: "02",
      title: "SECOND YEAR",
      description:
        "Developing architectural thinking, composition and spatial design.",
      image: "images/year2.jpg"
    },
    {
      number: "03",
      title: "THIRD YEAR",
      description:
        "Advanced architectural design, construction and architectural systems.",
      image: "images/year3.jpg"
    },
    {
      number: "04",
      title: "FOURTH YEAR",
      description:
        "Professional architectural thinking, research and advanced design.",
      image: "images/year4.jpg"
    }
  ];

  const source =
    years.length ? years : fallbackYears;


  const numbers =
    $("#yearNumbers");

  numbers.innerHTML =
    source.map((year, index) => {

      const number =
        String(
          year.number ||
          index + 1
        ).padStart(2, "0");

      return `
        <button
          class="year-number-item ${index === 0 ? "active" : ""}"
          data-year-index="${index}"
        >
          ${number}
        </button>
      `;

    }).join("");


  function activateYear(index) {

    const year =
      source[index];

    if (!year) return;

    currentYear =
      year;

    currentYear.index =
      index;


    $$(".year-number-item")
      .forEach((item, i) => {

        item.classList.toggle(
          "active",
          i === index
        );

      });


    const image =
      year.image ||
      year.img ||
      `images/year${index + 1}.jpg`;


    const visual =
      $("#yearVisualImage");


    if (gs) {

      gs.to(visual, {
        opacity: 0,
        scale: 1.14,
        duration: .3,

        onComplete: () => {

          visual.style.backgroundImage =
            `url("${image}")`;

          gs.to(visual, {
            opacity: 1,
            scale: 1.08,
            duration: .8,
            ease: "power4.out"
          });

        }
      });

    } else {

      visual.style.backgroundImage =
        `url("${image}")`;

    }


    $("#activeYearTitle").textContent =
      year.title ||
      year.name ||
      `YEAR ${index + 1}`;


    $("#activeYearDescription").textContent =
      year.description ||
      "Architectural knowledge, organized into one digital environment.";


    $(".years-counter").textContent =
      `${String(index + 1).padStart(2,"0")} / ${String(source.length).padStart(2,"0")}`;

  }


  $$(".year-number-item").forEach(item => {

    item.addEventListener("click", () => {

      activateYear(
        Number(item.dataset.yearIndex)
      );

    });

  });


  $("#yearNext").onclick = () => {

    const current =
      Number(
        $(".year-number-item.active")
          ?.dataset.yearIndex || 0
      );

    const next =
      (current + 1) % source.length;

    activateYear(next);

  };


  activateYear(0);


  if (gs) {

    gs.from(".year-number-item", {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: .08,
      ease: "power4.out"
    });

    gs.from(".years-visual", {
      x: 100,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out"
    });

  }

}

/* Entry into subjects (kept working): click the year image,
   or double-click the active year number. */
(function bindYearEntry() {
  const visual = $(".years-visual");
  if (visual) {
    visual.setAttribute("role", "button");
    visual.setAttribute("tabindex", "0");
    visual.setAttribute("aria-label", "Open selected year");
    visual.addEventListener("click", () => openYear(currentYear?.index || 0));
    visual.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openYear(currentYear?.index || 0); }
    });
  }
  const numbers = $("#yearNumbers");
  if (numbers) {
    numbers.addEventListener("dblclick", e => {
      const item = e.target.closest(".year-number-item");
      if (item) openYear(Number(item.dataset.yearIndex));
    });
  }
})();



function openYear(index) {

  const years = getYears();

  currentYear =
    years[index] ||
    createFallbackYear(index);

  currentYear.index = index;

  $("#years").classList.add("hidden");

  $("#academic").classList.remove("hidden");

  renderSubjects(0);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (gs) {

    gs.fromTo(
      "#academic",
      {
        opacity: 0,
        scale: .92
      },
      {
        opacity: 1,
        scale: 1,
        duration: 1.1,
        ease: "power4.out"
      }
    );

  }

}


function createFallbackYear(index) {

  return {

    title:
      `سنة ${index + 1}`,

    number:
      String(index + 1).padStart(2,"0"),

    terms: []

  };

}


/* ============================================================
   TERMS
============================================================ */

function normalizeTerms(year) {

  let terms =
    year.terms ||
    year.semesters ||
    year.termsData ||
    [];

  if (!Array.isArray(terms)) {

    if (typeof terms === "object") {
      terms = Object.values(terms);
    } else {
      terms = [];
    }

  }

  return terms;

}


/* ============================================================
   SUBJECTS
============================================================ */

function normalizeSubjects(term) {

  let subjects =
    term.subjects ||
    term.courses ||
    term.materials ||
    [];

  if (!Array.isArray(subjects)) {

    if (typeof subjects === "object") {
      subjects = Object.values(subjects);
    } else {
      subjects = [];
    }

  }

  return subjects;

}


/* ============================================================
   RESOURCES
============================================================ */

function normalizeResources(subject) {

  let resources =
    subject.sections ||
    subject.resources ||
    subject.categories ||
    [];

  if (!Array.isArray(resources)) {

    if (typeof resources === "object") {
      resources = Object.entries(resources)
        .map(([key,value]) => {

          if (Array.isArray(value)) {

            return {
              title: key,
              items: value
            };

          }

          if (typeof value === "object") {

            return {
              ...value,
              title:
                value.title ||
                value.name ||
                key
            };

          }

          return {
            title: key,
            file: value
          };

        });

    } else {
      resources = [];
    }

  }

  return resources;

}


/* ============================================================
   SUBJECTS SCREEN (Ahmed's renderSubjects / openSubject)
============================================================ */

function renderSubjects(termIndex = 0) {

  const terms = normalizeTerms(currentYear);

  if (!terms.length) return;

  currentTermIndex = Math.max(0, Math.min(termIndex, terms.length - 1));
  currentTerm = terms[currentTermIndex];
  const academicLabel = $("#academicLabel");
  if (academicLabel) academicLabel.textContent =
    `${String((currentYear.index || 0) + 1).padStart(2, "0")} / ${currentYear.name || currentYear.title || ""}`;

  const subjects = normalizeSubjects(currentTerm);

  const title =
    currentTerm.title ||
    currentTerm.name ||
    `TERM ${String(currentTermIndex + 1).padStart(2, "0")}`;

  const subjectList = subjects.map((subject, index) => {

    const name =
      subject.title ||
      subject.name ||
      `SUBJECT ${index + 1}`;

    const image =
      subject.image ||
      subject.img ||
      `images/year${(currentYear.index || 0) + 1}.jpg`;

    return `
      <button
        class="subject-row"
        data-subject-index="${index}"
      >

        <span class="subject-number">
          ${String(index + 1).padStart(2, "0")}
        </span>

        <span
          class="subject-thumb"
          style="background-image:url('${image}')"
        ></span>

        <span class="subject-name">
          ${name}
        </span>

        <span class="subject-arrow">
          →
        </span>

      </button>
    `;

  }).join("");


  $("#academicContent").innerHTML = `

    <div class="subjects-screen">

      <div class="subjects-intro">

        <div class="subjects-kicker">
          SELECT A SUBJECT
        </div>

        <h2>
          EXPLORE
          <br>
          <span>SUBJECTS.</span>
        </h2>

        <p>
          Your complete guide to
          architectural subjects
          and resources.
        </p>

        <div class="term-switch" role="tablist" aria-label="Terms">
          ${terms.map((term, i) => `
            <button class="term-switch-btn${i === currentTermIndex ? " active" : ""}"
              data-term-index="${i}" role="tab" aria-selected="${i === currentTermIndex}">
              TERM ${String(i + 1).padStart(2, "0")}
            </button>`).join("")}
        </div>

        <div class="subjects-counter">
          ${String(currentTermIndex + 1).padStart(2, "0")} / ${String(subjects.length).padStart(2, "0")}
        </div>

      </div>


      <div class="subjects-list">

        ${subjectList}

      </div>

    </div>
  `;


  $$(".subject-row").forEach(row => {

    row.addEventListener("click", () => {

      const index =
        Number(row.dataset.subjectIndex);

      openSubject(index);

    });

  });

  $$(".term-switch-btn").forEach(btn => {
    btn.addEventListener("click", () => renderSubjects(Number(btn.dataset.termIndex)));
  });


  if (gs) {

    gs.from(".subjects-intro", {
      x: -70,
      opacity: 0,
      duration: .9,
      ease: "power4.out"
    });

    gs.from(".subject-row", {
      x: 90,
      opacity: 0,
      duration: .7,
      stagger: .09,
      ease: "power4.out"
    });

  }

}


function openSubject(subjectIndex) {

  const subjects =
    normalizeSubjects(currentTerm);

  currentSubject =
    subjects[subjectIndex];

  if (!currentSubject) return;

  currentSubject.index = subjectIndex;

  const resources =
    normalizeResources(currentSubject);


  const subjectTitle =
    currentSubject.title ||
    currentSubject.name ||
    `SUBJECT ${subjectIndex + 1}`;


  $("#academicContent").innerHTML = `

    <div class="resource-screen">

      <div class="resource-header">

        <button
          class="resource-back"
          id="resourceBack"
        >
          ← BACK TO SUBJECTS
        </button>

        <div class="mini-logo">
          NEGM
        </div>

      </div>


      <div class="resource-main">

        <div class="resource-number">

          ${String(subjectIndex + 1).padStart(2,"0")}

        </div>


        <div class="resource-information">

          <div class="resource-kicker">
            ${currentYear.name || currentYear.title || "ACADEMIC LIBRARY"}
          </div>

          <h2>
            ${subjectTitle}
          </h2>

          <p>
            ${
              currentSubject.description ||
              "Architectural knowledge, lectures, drawings and references."
            }
          </p>

          <div class="resource-blue-line"></div>

        </div>


        <div class="resource-image"
          style="
            background-image:
            url('${
              currentSubject.image ||
              currentSubject.img ||
              `images/year${(currentYear.index || 0) + 1}.jpg`
            }');
          "
        ></div>

      </div>


      <div class="resource-tabs">

        ${
          resources.length
          ?
          resources.map((resource, index) => {

            return `

              <button
                class="resource-tab"
                data-resource-index="${index}"
              >

                <span>
                  ${
                    resource.title ||
                    resource.name ||
                    `RESOURCE ${index + 1}`
                  }
                </span>

                <span>→</span>

              </button>

            `;

          }).join("")
          :
          `
            <button class="resource-tab">
              <span>LECTURES</span>
              <span>→</span>
            </button>

            <button class="resource-tab">
              <span>BOOKS</span>
              <span>→</span>
            </button>

            <button class="resource-tab">
              <span>DRAWINGS</span>
              <span>→</span>
            </button>

            <button class="resource-tab">
              <span>EXAMS</span>
              <span>→</span>
            </button>

            <button class="resource-tab">
              <span>REFERENCES</span>
              <span>→</span>
            </button>
          `
        }

      </div>

    </div>
  `;


  $("#resourceBack").addEventListener(
    "click",
    () => {

      renderSubjects(currentTermIndex);

    }
  );


  $$(".resource-tab").forEach(tab => {

    tab.addEventListener("click", () => {

      const index =
        Number(tab.dataset.resourceIndex);

      if (
        Number.isFinite(index) &&
        resources[index]
      ) {

        openResource(resources[index]);

      }

    });

  });


  if (gs) {

    gs.from(".resource-main", {
      scale: .88,
      opacity: 0,
      duration: 1.1,
      ease: "power4.out"
    });

    gs.from(".resource-tab", {
      y: 40,
      opacity: 0,
      duration: .6,
      stagger: .08,
      ease: "power3.out"
    });

  }

}


/* ============================================================
   RESOURCE VIEWER
============================================================ */

function openResource(resource) {

  if (Array.isArray(resource.items)) {

    const items = resource.items;

    $("#academicContent").innerHTML = `
      <button class="resource-back" id="filesBack">← BACK TO SUBJECT</button>
      <div class="term-block">
        <div class="term-title">
          <h3>${resource.title || resource.name || "RESOURCE"}</h3>
          <span>${items.length} FILES</span>
        </div>
        <div class="resource-panel">
          ${items.length ? items.map((item, i) => `
            <article class="resource" data-file-index="${i}">
              <small>${String(i + 1).padStart(2, "0")}</small>
              <strong>${item.title || item.name || `FILE ${i + 1}`}</strong>
            </article>`).join("") : `
            <div class="resource"><small>01</small><strong>لا توجد ملفات بعد</strong></div>`}
        </div>
      </div>`;

    const filesBack = $("#filesBack");
    if (filesBack) filesBack.addEventListener("click", () => openSubject(currentSubject?.index || 0));
    $$(".resource[data-file-index]").forEach(el => {
      el.addEventListener("click", () => openResource(items[Number(el.dataset.fileIndex)]));
    });

    $("#academic").scrollIntoView({ behavior: "smooth" });
    return;
  }

  const viewer =
    $("#viewer");

  const pdf =
    $("#pdfViewer");

  const image =
    $("#imageViewer");

  const empty =
    $("#emptyViewer");


  const label =
    resource.title ||
    resource.name ||
    "RESOURCE";


  $("#viewerLabel").textContent =
    label.toUpperCase();


  pdf.style.display = "none";
  image.style.display = "none";
  empty.style.display = "none";


  const url =
    resource.url ||
    resource.link ||
    resource.file ||
    resource.src;


  if (!url) {

    empty.style.display = "block";

  }

  else if (
    /\.(pdf)(\?.*)?$/i.test(url)
  ) {

    pdf.src = url;

    pdf.style.display = "block";

  }

  else if (
    /\.(jpg|jpeg|png|webp|gif|svg)(\?.*)?$/i.test(url)
  ) {

    image.src = url;

    image.style.display = "block";

  }

  else {

    empty.innerHTML =
      "OPENING RESOURCE...";

    empty.style.display =
      "block";

    window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );

  }


  viewer.classList.add("open");

}


/* ============================================================
   VIEWER CLOSE
============================================================ */

$("#viewerClose").addEventListener(
  "click",
  () => {

    $("#viewer").classList.remove("open");

    $("#pdfViewer").src = "";
    $("#imageViewer").src = "";

  }
);


/* ============================================================
   BACK TO YEARS
============================================================ */

$("#backToYears").addEventListener(
  "click",
  () => {

    $("#academic").classList.add("hidden");

    $("#years").classList.remove("hidden");

    gs && gs.to(window, {
      scrollTo: {
        y: $("#years"),
        offsetY: 0
      },
      duration: .8,
      ease: "power3.inOut"
    });

  }
);


/* ============================================================
   MENU
============================================================ */

$("#menuButton").addEventListener(
  "click",
  () => {

    $("#menuPanel").classList.add("open");

  }
);


$("#menuClose").addEventListener(
  "click",
  () => {

    $("#menuPanel").classList.remove("open");

  }
);


$$("[data-scroll]").forEach(button => {

  button.addEventListener("click", () => {

    const id =
      button.dataset.scroll;

    $("#menuPanel").classList.remove("open");

    const target =
      document.getElementById(id);

    if (!target) return;

    if (id === "years" || id === "hero") {
      $("#academic").classList.add("hidden");
      $("#years").classList.remove("hidden");
    }

    gs && gs.to(window, {
      scrollTo: {
        y: target,
        offsetY: 0
      },
      duration: 1.2,
      ease: "power4.inOut"
    });

  });

});


/* ============================================================
   EXPLORE
============================================================ */

$("#exploreButton").addEventListener(
  "click",
  () => {

    gs && gs.to(window, {
      scrollTo: {
        y: $("#years"),
        offsetY: 0
      },
      duration: 1.5,
      ease: "power4.inOut"
    });

  }
);


/* ============================================================
   KEYBOARD
============================================================ */

document.addEventListener(
  "keydown",
  e => {

    if (e.key === "Escape") {

      $("#viewer").classList.remove("open");

      $("#menuPanel").classList.remove("open");

    }

  }
);


/* ============================================================
   INIT
============================================================ */

document.body.style.overflow = "hidden";

renderYears();

setTimeout(() => {

  playOpening();

}, 350);
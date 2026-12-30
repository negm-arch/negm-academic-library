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

  const container = $("#yearsGrid");

  if (!container) return;

  const years = getYears();

  /*
    لو data.js فاضي، يفضل الموقع شكله صحيح.
  */

  const fallbackYears = [
    {
      title: "سنة أولى",
      number: "01",
      image: "images/year1.jpg"
    },
    {
      title: "سنة ثانية",
      number: "02",
      image: "images/year2.jpg"
    },
    {
      title: "سنة ثالثة",
      number: "03",
      image: "images/year3.jpg"
    },
    {
      title: "سنة رابعة",
      number: "04",
      image: "images/year4.jpg"
    }
  ];

  const source =
    years.length
      ? years
      : fallbackYears;


  container.innerHTML = source.map((year, index) => {

    const number =
      year.number ||
      year.id ||
      String(index + 1).padStart(2, "0");

    const title =
      year.title ||
      year.name ||
      year.label ||
      `سنة ${index + 1}`;

    const image =
      year.image ||
      year.img ||
      `images/year${index + 1}.jpg`;

    return `

      <article
        class="year-card"
        data-year-index="${index}"
      >

        <div
          class="year-image"
          style="background-image:url('${image}')"
        ></div>

        <div class="year-number">
          ${String(number).padStart(2,"0")}
        </div>

        <div class="year-meta">

          <span>
            ${title}
          </span>

          <span class="year-arrow">
            →
          </span>

        </div>

      </article>

    `;

  }).join("");


  $$(".year-card").forEach(card => {

    card.addEventListener("click", () => {

      const index =
        Number(card.dataset.yearIndex);

      openYear(index);

    });

  });

}


/* ============================================================
   OPEN YEAR
============================================================ */

function openYear(index) {

  const years = getYears();

  currentYear =
    years[index] ||
    createFallbackYear(index);

  currentYear.index = index;

  gs && gs.to(window, {
    scrollTo: {
      y: $("#academic"),
      offsetY: 0
    },
    duration: .8,
    ease: "power3.inOut"
  });


  $("#years").classList.add("hidden");

  const academic = $("#academic");

  academic.classList.remove("hidden");

  renderAcademic(currentYear);


  if (gs) {

    gs.fromTo(
      academic,
      {
        opacity: 0,
        scale: .94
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
   ACADEMIC PAGE
============================================================ */

function renderAcademic(year) {

  const number =
    year.number ||
    String((year.index || 0) + 1)
      .padStart(2,"0");

  const title =
    year.title ||
    year.name ||
    `YEAR ${number}`;

  $("#academicLabel").textContent =
    `${number} / ${title}`;


  const terms =
    normalizeTerms(year);


  $("#academicContent").innerHTML =
    terms.map((term, termIndex) => {

      const termTitle =
        term.title ||
        term.name ||
        term.label ||
        `TERM ${termIndex + 1}`;

      const subjects =
        normalizeSubjects(term);


      return `

        <div class="term-block">

          <div class="term-title">

            <h3>
              ${termTitle}
            </h3>

            <span>
              ${String(termIndex + 1)
                .padStart(2,"0")}
              / TERM
            </span>

          </div>


          <div class="subject-grid">

            ${
              subjects.length
              ?
              subjects.map(
                (subject, subjectIndex) => {

                  return `

                    <article
                      class="subject"
                      data-term="${termIndex}"
                      data-subject="${subjectIndex}"
                    >

                      <span class="subject-index">
                        ${String(subjectIndex + 1)
                          .padStart(2,"0")}
                      </span>

                      <h4>
                        ${
                          subject.title ||
                          subject.name ||
                          `SUBJECT ${subjectIndex + 1}`
                        }
                      </h4>

                      <span class="subject-arrow">
                        →
                      </span>

                    </article>

                  `;

                }
              ).join("")
              :
              `
                <div class="subject">
                  <span class="subject-index">
                    01
                  </span>

                  <h4>
                    SUBJECTS
                  </h4>

                  <span class="subject-arrow">
                    →
                  </span>
                </div>
              `
            }

          </div>

        </div>

      `;

    }).join("");


  $$(".subject").forEach(subject => {

    subject.addEventListener("click", () => {

      const ti =
        Number(subject.dataset.term);

      const si =
        Number(subject.dataset.subject);

      openSubject(ti, si);

    });

  });


  if (gs) {

    gs.from(".term-block", {
      y: 70,
      opacity: 0,
      duration: .8,
      stagger: .18,
      ease: "power3.out"
    });

  }

}


/* ============================================================
   SUBJECT
============================================================ */

function openSubject(termIndex, subjectIndex) {

  const terms =
    normalizeTerms(currentYear);

  currentTerm =
    terms[termIndex];

  const subjects =
    normalizeSubjects(currentTerm);

  currentSubject =
    subjects[subjectIndex];

  if (!currentSubject) return;


  const resources =
    normalizeResources(currentSubject);


  const subjectTitle =
    currentSubject.title ||
    currentSubject.name ||
    `SUBJECT ${subjectIndex + 1}`;


  const academicContent =
    $("#academicContent");


  academicContent.innerHTML = `

    <div class="term-block">

      <div class="term-title">

        <h3>
          ${subjectTitle}
        </h3>

        <span>
          RESOURCE SYSTEM
        </span>

      </div>


      <div class="resource-panel">

        ${
          resources.length
          ?
          resources.map(
            (resource, index) => {

              return `

                <article
                  class="resource"
                  data-resource-index="${index}"
                >

                  <small>
                    ${String(index + 1)
                      .padStart(2,"0")}
                  </small>

                  <strong>
                    ${
                      resource.title ||
                      resource.name ||
                      `RESOURCE ${index + 1}`
                    }
                  </strong>

                </article>

              `;

            }
          ).join("")
          :
          `
            <div class="resource">

              <small>01</small>

              <strong>
                LECTURES
              </strong>

            </div>

            <div class="resource">

              <small>02</small>

              <strong>
                BOOKS PDF
              </strong>

            </div>

            <div class="resource">

              <small>03</small>

              <strong>
                IMAGES
              </strong>

            </div>

            <div class="resource">

              <small>04</small>

              <strong>
                DRAWINGS
              </strong>

            </div>

            <div class="resource">

              <small>05</small>

              <strong>
                SUMMARIES
              </strong>

            </div>

            <div class="resource">

              <small>06</small>

              <strong>
                PREVIOUS EXAMS
              </strong>

            </div>

            <div class="resource">

              <small>07</small>

              <strong>
                REFERENCES
              </strong>

            </div>

            <div class="resource">

              <small>08</small>

              <strong>
                EXERCISES
              </strong>

            </div>
          `
        }

      </div>

    </div>

  `;


  $$(".resource").forEach(resource => {

    resource.addEventListener("click", () => {

      const index =
        Number(resource.dataset.resourceIndex);

      if (
        Number.isFinite(index) &&
        resources[index]
      ) {

        openResource(resources[index]);

      }

    });

  });


  if (gs) {

    gs.from(".resource", {
      scale: .85,
      opacity: 0,
      y: 30,
      duration: .7,
      stagger: .07,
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
/* =========================================================
   NEGM ACADEMIC LIBRARY
   APPLICATION ENGINE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];


  /* =======================================================
     GSAP
  ======================================================= */

  const gs = window.gsap || null;


  /* =======================================================
     DATA ADAPTER
  ======================================================= */

  function getRootData() {

    if (typeof libraryData !== "undefined")
      return libraryData;

    if (typeof data !== "undefined")
      return data;

    if (typeof academicData !== "undefined")
      return academicData;

    return {};
  }


  const DATA = getRootData();


  function getYears() {

    return (
      DATA.years ||
      DATA.year ||
      DATA.academicYears ||
      []
    );
  }


  function getTerms(year) {

    return (
      year.terms ||
      year.semesters ||
      year.termsList ||
      []
    );
  }


  function getSubjects(term) {

    return (
      term.subjects ||
      term.courses ||
      term.materials ||
      []
    );
  }


  const SECTION_TITLES = {
    "محاضرات": "LECTURES",
    "كتب PDF": "BOOKS & PDF",
    "صور": "IMAGES",
    "رسومات": "DRAWINGS",
    "ملخصات": "SUMMARIES",
    "امتحانات سابقة": "PREVIOUS EXAMS",
    "مراجع": "REFERENCES",
    "تمارين": "EXERCISES"
  };

  function getResources(subject) {

    const resources =
      subject.sections ||
      subject.resources ||
      subject.categories ||
      subject.files ||
      [];

    if (Array.isArray(resources))
      return resources;

    return Object.entries(resources).map(
      ([key, value]) => ({
        title: SECTION_TITLES[key] || key,
        name: key,
        items: Array.isArray(value) ? value : []
      })
    );
  }


  function normalizeTitle(object, fallback) {

    if (!object)
      return fallback;

    return (
      object.title ||
      object.name ||
      object.label ||
      fallback
    );
  }


  function imageForYear(index) {

    return `images/year${index + 1}.jpg`;

  }


  function getSubjectImage(subject, yearIndex) {

    return (
      subject.image ||
      subject.img ||
      subject.thumbnail ||
      imageForYear(yearIndex)
    );

  }


  /* =======================================================
     FALLBACK DATA
  ======================================================= */

  function fallbackYears() {

    return [

      {
        number: "01",
        title: "FIRST YEAR",
        description:
          "Foundation, architectural drawing, design principles and the first steps into architectural thinking.",
        image: "images/year1.jpg",
        terms: [
          {
            title: "TERM 01",
            subjects: []
          },
          {
            title: "TERM 02",
            subjects: []
          }
        ]
      },

      {
        number: "02",
        title: "SECOND YEAR",
        description:
          "Developing spatial thinking, architectural composition and design methodology.",
        image: "images/year2.jpg",
        terms: [
          {
            title: "TERM 01",
            subjects: []
          },
          {
            title: "TERM 02",
            subjects: []
          }
        ]
      },

      {
        number: "03",
        title: "THIRD YEAR",
        description:
          "Advanced architectural design, construction systems and architectural technologies.",
        image: "images/year3.jpg",
        terms: [
          {
            title: "TERM 01",
            subjects: []
          },
          {
            title: "TERM 02",
            subjects: []
          }
        ]
      },

      {
        number: "04",
        title: "FOURTH YEAR",
        description:
          "Advanced professional architectural thinking, research and integrated design.",
        image: "images/year4.jpg",
        terms: [
          {
            title: "TERM 01",
            subjects: []
          },
          {
            title: "TERM 02",
            subjects: []
          }
        ]
      }

    ];

  }


  let years =
    getYears().length
      ? getYears()
      : fallbackYears();


  /* =======================================================
     STATE
  ======================================================= */

  let currentYearIndex = 0;

  let currentTermIndex = 0;

  let currentSubjectIndex = 0;

  let currentYear = years[0];

  let currentTerm = null;

  let currentSubject = null;


  /* =======================================================
     PAGE SYSTEM
  ======================================================= */

  const pages = [
    "home",
    "years",
    "terms",
    "subjects",
    "resources"
  ];


  function showPage(id) {

    pages.forEach(page => {

      const element =
        document.getElementById(page);

      if (!element)
        return;

      element.classList.toggle(
        "active-page",
        page === id
      );

    });


    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });


    if (gs) {

      const target =
        document.getElementById(id);

      gs.fromTo(
        target,
        {
          opacity: 0,
          scale: .96,
          y: 30
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: .8,
          ease: "power4.out"
        }
      );

    }

  }


  /* =======================================================
     HOME
  ======================================================= */

  function openHome() {

    showPage("home");

  }


  /* =======================================================
     YEARS
  ======================================================= */

  function renderYears() {

    const container =
      $("#giantYears");

    container.innerHTML =
      years.map((year, index) => {

        const number =
          String(
            year.number ||
            index + 1
          ).padStart(2, "0");

        return `
          <button
            class="year-number ${index === currentYearIndex ? "active" : ""}"
            data-index="${index}"
          >
            ${number}
          </button>
        `;

      }).join("");


    $$(".year-number").forEach(button => {

      button.addEventListener(
        "click",
        () => {

          selectYear(
            Number(button.dataset.index)
          );

        }
      );

    });


    selectYear(currentYearIndex, false);

  }


  function selectYear(index, animate = true) {

    currentYearIndex = index;

    currentYear =
      years[index];

    if (!currentYear)
      return;


    $$(".year-number").forEach(
      (button, i) => {

        button.classList.toggle(
          "active",
          i === index
        );

      }
    );


    const title =
      normalizeTitle(
        currentYear,
        `YEAR ${String(index + 1).padStart(2,"0")}`
      );


    $("#yearTitle").textContent =
      title;


    $("#yearDescription").textContent =
      currentYear.description ||
      "Academic subjects, learning materials and resources organized for architecture students.";


    $("#yearCounter").textContent =
      `${String(index + 1).padStart(2,"0")} / ${String(years.length).padStart(2,"0")}`;


    const image =
      currentYear.image ||
      currentYear.img ||
      imageForYear(index);


    const imageElement =
      $("#yearsImage");


    if (animate && gs) {

      gs.to(
        imageElement,
        {
          opacity: 0,
          scale: 1.14,
          duration: .25,
          onComplete: () => {

            imageElement.style.backgroundImage =
              `url("${image}")`;

            gs.to(
              imageElement,
              {
                opacity: 1,
                scale: 1.06,
                duration: .8,
                ease: "power4.out"
              }
            );

          }
        }
      );

    } else {

      imageElement.style.backgroundImage =
        `url("${image}")`;

    }

  }


  function enterCurrentYear() {

    const terms =
      getTerms(currentYear);


    currentTermIndex = 0;

    renderTerms();

    showPage("terms");

  }


  /* =======================================================
     TERMS
  ======================================================= */

  function renderTerms() {

    const terms =
      getTerms(currentYear);


    $("#termYearNumber").textContent =
      String(currentYearIndex + 1)
        .padStart(2, "0");


    $("#termYearTitle").textContent =
      normalizeTitle(
        currentYear,
        `YEAR ${currentYearIndex + 1}`
      );


    const container =
      $("#termsList");


    if (!terms.length) {

      container.innerHTML = `
        <div class="empty-state">
          NO TERMS AVAILABLE YET
        </div>
      `;

      return;

    }


    container.innerHTML =
      terms.map((term, index) => {

        return `

          <button
            class="term-row"
            data-index="${index}"
          >

            <span class="term-number">
              ${String(index + 1).padStart(2,"0")}
            </span>

            <span class="term-name">
              ${normalizeTitle(
                term,
                `TERM ${String(index + 1).padStart(2,"0")}`
              )}
            </span>

            <span class="term-arrow">
              →
            </span>

          </button>

        `;

      }).join("");


    $$(".term-row").forEach(row => {

      row.addEventListener(
        "click",
        () => {

          openTerm(
            Number(row.dataset.index)
          );

        }
      );

    });

  }


  function openTerm(index) {

    const terms =
      getTerms(currentYear);


    currentTermIndex = index;

    currentTerm =
      terms[index];


    if (!currentTerm)
      return;


    renderSubjects();

    showPage("subjects");

  }



  /* =======================================================
     SUBJECTS
  ======================================================= */

  function renderSubjects() {

    const subjects =
      getSubjects(currentTerm);


    const container =
      $("#subjectsList");


    if (!subjects.length) {

      container.innerHTML = `

        <div class="empty-state">

          SUBJECTS WILL APPEAR HERE

          <small>
            Add your subjects to data.js
          </small>

        </div>

      `;

      return;

    }


    container.innerHTML =
      subjects.map((subject, index) => {

        const title =
          normalizeTitle(
            subject,
            `SUBJECT ${String(index + 1).padStart(2,"0")}`
          );


        const image =
          getSubjectImage(
            subject,
            currentYearIndex
          );


        return `

          <button
            class="subject-row"
            data-index="${index}"
          >

            <span class="subject-number">
              ${String(index + 1).padStart(2,"0")}
            </span>

            <span
              class="subject-thumb"
              style="background-image:url('${image}')"
            ></span>

            <span class="subject-name">
              ${title}
            </span>

            <span class="subject-arrow">
              →
            </span>

          </button>

        `;

      }).join("");


    $$(".subject-row").forEach(row => {

      row.addEventListener(
        "click",
        () => {

          openSubject(
            Number(row.dataset.index)
          );

        }
      );

    });

  }


  function openSubject(index) {

    const subjects =
      getSubjects(currentTerm);


    currentSubjectIndex = index;

    currentSubject =
      subjects[index];


    if (!currentSubject)
      return;


    renderResources();

    showPage("resources");

  }


  /* =======================================================
     RESOURCES
  ======================================================= */

  function renderResources() {

    const subject =
      currentSubject;


    const title =
      normalizeTitle(
        subject,
        `SUBJECT ${currentSubjectIndex + 1}`
      );


    $("#resourceYear").textContent =
      normalizeTitle(
        currentYear,
        `YEAR ${currentYearIndex + 1}`
      );


    $("#resourceSubject").textContent =
      title;


    $("#resourceDescription").textContent =
      subject.description ||
      "Lectures, books, drawings, images, summaries, exams, references and exercises.";


    const image =
      getSubjectImage(
        subject,
        currentYearIndex
      );


    $("#resourceImage").style.backgroundImage =
      `url("${image}")`;


    const resources =
      getResources(subject);


    const container =
      $("#resourceList");


    /* -------------------------------------------------------
       If data.js has resources
    ------------------------------------------------------- */

    if (resources.length) {

      container.innerHTML =
        resources.map(
          (resource, index) => {

            return `

              <button
                class="resource-row"
                data-index="${index}"
              >

                <span class="resource-row-number">
                  ${String(index + 1).padStart(2,"0")}
                </span>

                <span class="resource-row-name">
                  ${normalizeTitle(
                    resource,
                    `RESOURCE ${index + 1}`
                  )}
                </span>

                <span class="resource-row-count">
                  →
                </span>

              </button>

            `;

          }
        ).join("");

    }


    /* -------------------------------------------------------
       Standard 8 academic sections
       If the subject does not have sections yet.
    ------------------------------------------------------- */

    else {

      const standardResources = [

        "LECTURES",
        "BOOKS & PDF",
        "IMAGES",
        "DRAWINGS",
        "SUMMARIES",
        "PREVIOUS EXAMS",
        "REFERENCES",
        "EXERCISES"

      ];


      container.innerHTML =
        standardResources.map(
          (name, index) => {

            return `

              <button
                class="resource-row"
                data-standard="${index}"
              >

                <span class="resource-row-number">
                  ${String(index + 1).padStart(2,"0")}
                </span>

                <span class="resource-row-name">
                  ${name}
                </span>

                <span class="resource-row-count">
                  →
                </span>

              </button>

            `;

          }
        ).join("");

    }


    $$(".resource-row").forEach(row => {

      row.addEventListener(
        "click",
        () => {

          const index =
            Number(row.dataset.index);


          if (
            Number.isFinite(index) &&
            resources[index] &&
            Array.isArray(resources[index].items)
          ) {

            renderSectionFiles(
              resources[index]
            );

          } else if (
            Number.isFinite(index) &&
            resources[index]
          ) {

            openResource(
              resources[index]
            );

          } else {

            showResourceMessage(
              row.querySelector(
                ".resource-row-name"
              ).textContent
            );

          }

        }
      );

    });

  }


  function renderSectionFiles(section) {

    const container =
      $("#resourceList");

    const items =
      section.items || [];

    container.innerHTML =
      `
        <button class="resource-row" id="sectionBack">
          <span class="resource-row-number">←</span>
          <span class="resource-row-name">BACK TO SECTIONS</span>
          <span class="resource-row-count"></span>
        </button>
      ` +
      (items.length
        ? items.map((item, index) => `
            <button class="resource-row" data-file-index="${index}">
              <span class="resource-row-number">${String(index + 1).padStart(2,"0")}</span>
              <span class="resource-row-name">${item.name || item.title || `FILE ${index + 1}`}</span>
              <span class="resource-row-count">→</span>
            </button>
          `).join("")
        : `
            <div class="resource-row">
              <span class="resource-row-number">—</span>
              <span class="resource-row-name">NO FILES YET</span>
              <span class="resource-row-count"></span>
            </div>
          `);

    $("#sectionBack").addEventListener(
      "click",
      renderResources
    );

    $$("[data-file-index]", container).forEach(row => {

      row.addEventListener("click", () => {

        const item =
          items[Number(row.dataset.fileIndex)];

        openResource({
          ...item,
          title: item.name || item.title || section.title
        });

      });

    });

  }


  /* =======================================================
     RESOURCE VIEWER
  ======================================================= */

  function openResource(resource) {

    const title =
      normalizeTitle(
        resource,
        "RESOURCE"
      );


    const url =
      resource.url ||
      resource.link ||
      resource.file ||
      resource.src;


    $("#viewerTitle").textContent =
      title;


    const frame =
      $("#viewerFrame");


    if (!url) {

      frame.innerHTML = `

        <div
          style="
            height:100%;
            display:flex;
            align-items:center;
            justify-content:center;
            flex-direction:column;
            gap:15px;
            color:#666;
            font-family:var(--mono);
            font-size:9px;
          "
        >

          <div style="color:#1557ff">
            RESOURCE
          </div>

          FILE NOT CONNECTED YET

        </div>

      `;

    }

    else {

      const lower =
        url.toLowerCase();


      if (
        lower.endsWith(".jpg") ||
        lower.endsWith(".jpeg") ||
        lower.endsWith(".png") ||
        lower.endsWith(".webp") ||
        lower.endsWith(".gif")
      ) {

        frame.innerHTML =
          `<img src="${url}" alt="${title}">`;

      }

      else {

        frame.innerHTML =
          `<iframe
             src="${url}"
             title="${title}"
           ></iframe>`;

      }

    }


    $("#viewer").classList.remove(
      "hidden"
    );


    if (gs) {

      gs.fromTo(
        "#viewer",
        {
          opacity: 0,
          scale: .96
        },
        {
          opacity: 1,
          scale: 1,
          duration: .5,
          ease: "power3.out"
        }
      );

    }

  }


  function showResourceMessage(name) {

    $("#viewerTitle").textContent =
      name;


    $("#viewerFrame").innerHTML = `

      <div
        style="
          height:100%;
          display:flex;
          align-items:center;
          justify-content:center;
          flex-direction:column;
          gap:15px;
          font-family:var(--mono);
          color:#666;
          font-size:9px;
        "
      >

        <div style="
          color:#1557ff;
          font-size:22px;
        ">
          NEGM
        </div>

        FILES WILL APPEAR HERE

      </div>

    `;


    $("#viewer").classList.remove(
      "hidden"
    );

  }


  function closeViewer() {

    $("#viewer").classList.add(
      "hidden"
    );

    $("#viewerFrame").innerHTML = "";

  }



  /* =======================================================
     SEARCH
  ======================================================= */

  function searchEverything(query) {

    const q =
      query.trim().toLowerCase();


    if (!q)
      return [];


    const results = [];


    years.forEach(
      (year, yi) => {

        const yearName =
          normalizeTitle(
            year,
            `YEAR ${yi + 1}`
          );


        if (
          yearName
            .toLowerCase()
            .includes(q)
        ) {

          results.push({
            type: "YEAR",
            title: yearName,
            action: () => {

              selectYear(yi);

              showPage("years");

            }
          });

        }


        getTerms(year).forEach(
          (term, ti) => {

            const termName =
              normalizeTitle(
                term,
                `TERM ${ti + 1}`
              );


            getSubjects(term).forEach(
              (subject, si) => {

                const subjectName =
                  normalizeTitle(
                    subject,
                    `SUBJECT ${si + 1}`
                  );


                if (
                  subjectName
                    .toLowerCase()
                    .includes(q) ||
                  (subject.name || "")
                    .toLowerCase()
                    .includes(q)
                ) {

                  results.push({

                    type: "SUBJECT",

                    title: subjectName,

                    subtitle:
                      `${yearName} / ${termName}`,

                    action: () => {

                      currentYearIndex = yi;

                      currentYear = year;

                      currentTermIndex = ti;

                      currentTerm = term;

                      currentSubjectIndex = si;

                      currentSubject = subject;

                      renderResources();

                      showPage("resources");

                    }

                  });

                }

              }
            );

          }
        );

      }
    );


    return results;

  }


  function renderSearch(query) {

    const results =
      searchEverything(query);


    const container =
      $("#searchResults");


    if (!results.length) {

      container.innerHTML = `

        <div
          style="
            padding:30px 0;
            color:#555;
            font-family:var(--mono);
            font-size:9px;
          "
        >
          NO RESULTS
        </div>

      `;

      return;

    }


    container.innerHTML =
      results
        .slice(0, 20)
        .map(
          (_, index) => {

            const result =
              results[index];

            return `

              <button
                class="search-result"
                data-index="${index}"
              >

                <span>

                  <small
                    style="
                      color:#1557ff;
                      font-family:var(--mono);
                      font-size:7px;
                    "
                  >
                    ${result.type}
                  </small>

                  <br>

                  ${result.title}

                  ${
                    result.subtitle
                      ? `
                        <small
                          style="
                            display:block;
                            color:#555;
                            margin-top:5px;
                          "
                        >
                          ${result.subtitle}
                        </small>
                      `
                      : ""
                  }

                </span>

                <span>→</span>

              </button>

            `;

          }
        ).join("");


    $$(".search-result").forEach(
      row => {

        row.addEventListener(
          "click",
          () => {

            const result =
              results[
                Number(row.dataset.index)
              ];

            closeSearch();

            result.action();

          }
        );

      }
    );

  }


  function openSearch() {

    $("#searchOverlay")
      .classList
      .remove("hidden");

    setTimeout(
      () => $("#searchInput").focus(),
      100
    );

  }


  function closeSearch() {

    $("#searchOverlay")
      .classList
      .add("hidden");

    $("#searchInput").value = "";

    $("#searchResults").innerHTML = "";

  }


  /* =======================================================
     MENU
  ======================================================= */

  function openMenu() {

    $("#menuOverlay")
      .classList
      .remove("hidden");

  }


  function closeMenu() {

    $("#menuOverlay")
      .classList
      .add("hidden");

  }



  /* =======================================================
     CINEMATIC OPENING
  ======================================================= */

  let openingTimeline = null;
  let openingFinished = false;

  function finishOpening() {

    if (openingFinished)
      return;

    openingFinished = true;

    if (openingTimeline)
      openingTimeline.kill();

    const opening = $("#opening");

    if (opening)
      opening.remove();

    animateHome();

  }

  function openingAnimation() {

    if (!gs) {

      finishOpening();

      return;

    }


    const tl =
      gs.timeline();

    openingTimeline = tl;


    /* POINT */

    tl.fromTo(
      ".opening-point",
      {
        scale: 0,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: .35,
        ease: "power3.out"
      }
    );


    /* GEOMETRY */

    tl.fromTo(
      ".opening-geometry",
      {
        scale: .35,
        opacity: 0,
        rotation: -15
      },
      {
        scale: 1,
        opacity: .65,
        rotation: -8,
        duration: 1.1,
        ease: "power4.out"
      },
      "-=.1"
    );


    tl.to(
      ".opening-grid",
      {
        opacity: .2,
        duration: .5
      },
      "-=.8"
    );


    /* BEAM ONE */

    tl.fromTo(
      ".beam-1",
      {
        opacity: 0,
        x: -300,
        scaleY: .4
      },
      {
        opacity: 1,
        x: 0,
        scaleY: 1,
        duration: .7,
        ease: "power3.inOut"
      }
    );


    /* BEAM TWO */

    tl.fromTo(
      ".beam-2",
      {
        opacity: 0,
        x: 300,
        scaleY: .4
      },
      {
        opacity: .8,
        x: 0,
        scaleY: 1,
        duration: .7,
        ease: "power3.inOut"
      },
      "-=.55"
    );


    /* N GLOW */

    tl.to(
      ".opening-n-glow",
      {
        opacity: 1,
        duration: .4
      },
      "-=.2"
    );


    /* N */

    tl.fromTo(
      ".opening-n",
      {
        opacity: 0,
        scale: .5,
        rotationY: -35
      },
      {
        opacity: 1,
        scale: 1,
        rotationY: 0,
        duration: 1,
        ease: "power4.out"
      },
      "-=.3"
    );


    /* N LINES */

    tl.fromTo(
      ".n-line",
      {
        scaleY: 0
      },
      {
        scaleY: 1,
        duration: .7,
        stagger: .1,
        ease: "power4.out"
      },
      "-=.7"
    );


    /* BLUE SWEEP */

    tl.to(
      ".beam-1",
      {
        rotation: 105,
        x: 120,
        duration: .8,
        ease: "power3.inOut"
      }
    );


    /* N EXIT */

    tl.to(
      ".opening-n",
      {
        scale: 1.8,
        opacity: 0,
        duration: .75,
        ease: "power4.in"
      }
    );


    tl.to(
      ".opening-geometry",
      {
        scale: 2.2,
        opacity: 0,
        duration: .7
      },
      "<"
    );


    /* NEGM */

    tl.fromTo(
      ".opening-brand",
      {
        opacity: 0,
        scale: .8,
        y: 25
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1,
        ease: "power4.out"
      }
    );


    /* BLUE E FLASH */

    tl.to(
      ".blue-e",
      {
        textShadow:
          "0 0 20px #1557ff, 0 0 60px #1557ff, 0 0 120px rgba(21,87,255,.8)",
        duration: .35,
        yoyo: true,
        repeat: 1
      }
    );


    /* HOLD */

    tl.to(
      {},
      {
        duration: .8
      }
    );


    /* EXIT */

    tl.to(
      "#opening",
      {
        opacity: 0,
        scale: 1.05,
        duration: .9,
        ease: "power3.inOut",
        onComplete: finishOpening
      }
    );

  }


  function animateHome() {

    if (!gs)
      return;


    const tl =
      gs.timeline();


    tl.from(
      ".home-content > *",
      {
        y: 45,
        opacity: 0,
        duration: .7,
        stagger: .08,
        ease: "power4.out"
      }
    );


    tl.from(
      ".home-architecture",
      {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
      },
      "-=.7"
    );


    tl.from(
      ".home-plan-lines span",
      {
        scaleX: 0,
        transformOrigin: "left",
        duration: .7,
        stagger: .08,
        ease: "power3.out"
      },
      "-=.7"
    );

  }


  /* =======================================================
     EVENTS
  ======================================================= */

  $("#exploreButton")
    .addEventListener(
      "click",
      () => {

        renderYears();

        showPage("years");

      }
    );


  $("#yearEnter")
    .addEventListener(
      "click",
      enterCurrentYear
    );


  $("#termsBack")
    .addEventListener(
      "click",
      () => showPage("years")
    );


  $("#subjectsBack")
    .addEventListener(
      "click",
      () => showPage("terms")
    );


  $("#resourcesBack")
    .addEventListener(
      "click",
      () => showPage("subjects")
    );


  $("#viewerClose")
    .addEventListener(
      "click",
      closeViewer
    );


  $("#logoHome")
    .addEventListener(
      "click",
      openHome
    );


  $("#menuButton")
    .addEventListener(
      "click",
      openMenu
    );


  $("#menuClose")
    .addEventListener(
      "click",
      closeMenu
    );


  $$("#menuOverlay nav button")
    .forEach(button => {

      button.addEventListener(
        "click",
        () => {

          const page =
            button.dataset.page;

          if (page) {

            closeMenu();

            if (page === "years") {

              renderYears();

            }

            showPage(page);

          }

        }
      );

    });


  $("#menuSearch")
    .addEventListener(
      "click",
      () => {

        closeMenu();

        openSearch();

      }
    );


  $("#searchInput")
    .addEventListener(
      "input",
      event => {

        renderSearch(
          event.target.value
        );

      }
    );


  $("#searchClose")
    .addEventListener(
      "click",
      closeSearch
    );


  $("#openingSkip")
    .addEventListener(
      "click",
      finishOpening
    );


  document.addEventListener(
    "keydown",
    event => {

      if (
        !openingFinished &&
        (event.key === "Escape" ||
         event.key === "Enter" ||
         event.key === " ")
      ) {

        finishOpening();

      }

    }
  );


  /* =======================================================
     INITIALIZE
  ======================================================= */

  renderYears();

  showPage("home");

  openingAnimation();

});

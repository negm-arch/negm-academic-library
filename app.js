/* =====================================================
   NEGM ACADEMIC LIBRARY
===================================================== */

let currentYear = null;
let currentTerm = null;
let currentSubject = null;


/* =====================================================
   HELPERS
===================================================== */

const $ = selector =>
document.querySelector(selector);

const show = id => {

document.querySelectorAll(
".page-section,.search-page,#home"
).forEach(el=>{

el.classList.add("hidden-section");

});

$(id).classList.remove("hidden-section");

const menu = $("#mobileMenu");
if(menu) menu.style.display = "none";

window.scrollTo({
top:0,
behavior:"smooth"
});

};


function getYears(){

/*
 Supports either:

 data.years

 OR

 years
*/

if(typeof data !== "undefined"){

if(Array.isArray(data))
return data;

if(Array.isArray(data.years))
return data.years;

}

if(typeof libraryData !== "undefined"){

if(Array.isArray(libraryData))
return libraryData;

if(Array.isArray(libraryData.years))
return libraryData.years;

}

return [];

}


/* =====================================================
   OPENING
===================================================== */

async function runOpening(){

const intro =
$("#opening");

const camera =
document.querySelector(".opening-camera");

const point =
document.querySelector(".opening-point");

const lines =
document.querySelector(".opening-lines");

const beam =
document.querySelector(".neon-beam");

const n =
document.querySelector(".opening-n");

const light =
document.querySelector(".opening-light");

const logo =
document.querySelector(".opening-logo");

const subtitle =
document.querySelector(".opening-subtitle");

const dataEls =
document.querySelectorAll(".opening-data");

const site =
$("#site");


const animate = (
element,
keyframes,
duration,
delay=0
)=>{

return new Promise(resolve=>{

setTimeout(()=>{

const animation =
element.animate(
keyframes,
{
duration,
fill:"forwards",
easing:
"cubic-bezier(.76,0,.24,1)"
}
);

animation.onfinish=resolve;

},delay);

});

};


/* point */

await animate(

point,

[
{
transform:
"translate(-50%,-50%) scale(1)",
opacity:1
},
{
transform:
"translate(-50%,-50%) scale(18)",
opacity:0
}
],

650
);


/* architectural drawing */

await animate(

lines,

[
{
opacity:0,
transform:"scale(.3) rotate(-8deg)"
},
{
opacity:1,
transform:"scale(1) rotate(0deg)"
}
],

1200
);


/* blue beam */

await animate(

beam,

[
{
transform:
"rotate(-27deg) scaleX(0)"
},
{
transform:
"rotate(-27deg) scaleX(1)"
}
],

1000
);


/* N */

await animate(

n,

[
{
opacity:0,
transform:
"translate(-50%,-50%) scale(.04)"
},
{
opacity:1,
transform:
"translate(-50%,-50%) scale(1)"
}
],

1200
);


/* blue light */

await animate(

light,

[
{
transform:
"translate(-50%,-50%) scaleY(0)"
},
{
transform:
"translate(-50%,-50%) scaleY(1)"
}
],

600
);


/* camera dive */

await animate(

camera,

[
{
transform:"scale(1)"
},
{
transform:"scale(1.45)"
}
],

900
);


/* N out */

await animate(

n,

[
{
opacity:1,
transform:
"translate(-50%,-50%) scale(1)"
},
{
opacity:0,
transform:
"translate(-50%,-50%) scale(1.25)"
}
],

500
);


/* logo */

await animate(

logo,

[
{
opacity:0,
transform:
"translate(-50%,-50%) scale(.45)"
},
{
opacity:1,
transform:
"translate(-50%,-50%) scale(1)"
}
],

850
);


/* subtitle */

await animate(

subtitle,

[
{
opacity:0,
transform:
"translate(-50%,-50%) translateY(20px)"
},
{
opacity:1,
transform:
"translate(-50%,-50%) translateY(0)"
}
],

550
);


/* technical data */

dataEls.forEach((el,i)=>{

setTimeout(()=>{

el.animate(

[
{
opacity:0,
transform:"translateY(10px)"
},
{
opacity:1,
transform:"translateY(0)"
}
],

{
duration:450,
fill:"forwards"
}

);

},i*100);

});


await new Promise(
resolve=>setTimeout(resolve,500)
);


/* camera pull */

await animate(

camera,

[
{
transform:"scale(1.45)"
},
{
transform:"scale(1)"
}
],

1100
);


/* website */

site.classList.remove("hidden");

await animate(

site,

[
{
opacity:0,
transform:"scale(1.04)"
},
{
opacity:1,
transform:"scale(1)"
}
],

900
);


/* intro */

await animate(

intro,

[
{opacity:1},
{opacity:0}
],

800
);

intro.remove();

}


runOpening();


/* =====================================================
   HOME
===================================================== */

function goHome(){

show("#home");

}


/* =====================================================
   YEARS
===================================================== */

function openYears(){

renderYears();

show("#years");

}


function renderYears(){

const container =
$("#yearsGrid");

const years =
getYears();

container.innerHTML="";


years.forEach((year,index)=>{

const number =
String(index+1).padStart(2,"0");

const name =
year.name ||
year.title ||
`YEAR ${number}`;

const image =
year.image ||
`images/year${index+1}.jpg`;

const card =
document.createElement("article");

card.className="year-card";

card.innerHTML=`

<img
src="${image}"
alt="${name}"
loading="lazy"
>

<div class="year-info">

<div class="year-number">
${number}
</div>

<div class="year-name">
${name}
</div>

<div class="year-arrow">
→
</div>

</div>
`;

card.onclick=()=>{

openYear(year,index);

};

container.appendChild(card);

});

}


/* =====================================================
   YEAR
===================================================== */

function openYear(year,index){

currentYear=year;

const number =
String(index+1).padStart(2,"0");

const terms =
year.terms ||
year.semesters ||
[];


$("#termContent").innerHTML=`

<div class="section-header">

<div>

<small>
ACADEMIC YEAR / ${number}
</small>

<h2>
${year.name || `YEAR ${number}`}
</h2>

</div>

<span>
${terms.length} TERMS
</span>

</div>

<div class="term-grid">

${terms.map((term,i)=>`

<article
class="term-card"
onclick="openTerm(${i})"
>

<div class="card-number">
TERM ${String(i+1).padStart(2,"0")}
</div>

<div class="card-title">
${term.name || term.title || `TERM ${i+1}`}
</div>

<div class="card-meta">
${(term.subjects || []).length} SUBJECTS
</div>

</article>

`).join("")}

</div>
`;

show("#terms");

}


/* =====================================================
   TERM
===================================================== */

function openTerm(index){

const terms =
currentYear.terms ||
currentYear.semesters ||
[];

currentTerm =
terms[index];

const subjects =
currentTerm.subjects ||
[];

$("#subjectContent").innerHTML=`

<div class="section-header">

<div>

<small>
${currentYear.name || "YEAR"} /
TERM ${String(index+1).padStart(2,"0")}
</small>

<h2>
${currentTerm.name || currentTerm.title || `TERM ${index+1}`}
</h2>

</div>

<span>
${subjects.length} SUBJECTS
</span>

</div>

<div class="subject-grid">

${subjects.map((subject,i)=>`

<article
class="subject-card"
onclick="openSubject(${i})"
>

<div class="card-number">
${String(i+1).padStart(2,"0")}
</div>

<div class="card-title">
${subject.name || subject.title}
</div>

<div class="card-meta">
EXPLORE SUBJECT
</div>

</article>

`).join("")}

</div>
`;

show("#subjects");

}


/* =====================================================
   SUBJECT
===================================================== */

function openSubject(index){

const subjects =
currentTerm.subjects ||
[];

currentSubject =
subjects[index];

const sections =
currentSubject.sections ||
currentSubject.resources ||
{};


/*
 If data uses an array
*/

let resourceEntries=[];

if(Array.isArray(sections)){

resourceEntries=sections;

}

/*
 If data uses object
*/

else{

resourceEntries=
Object.entries(sections)
.map(([key,value])=>({

name:key,
items:Array.isArray(value)
?value
:value ? [value] : []

}));

}


$("#resourceContent").innerHTML=`

<div class="section-header">

<div>

<small>
SUBJECT / ACADEMIC RESOURCE
</small>

<h2>
${currentSubject.name ||
currentSubject.title}
</h2>

</div>

<span>
${resourceEntries.length} SECTIONS
</span>

</div>

<div class="resource-list">

${resourceEntries.map((section,i)=>`

<div
class="resource-row"
onclick="openResource(${i})"
>

<div class="resource-index">
${String(i+1).padStart(2,"0")}
</div>

<div class="resource-name">
${formatResourceName(section.name)}
</div>

<div class="resource-count">
${(section.items || []).length} FILES
</div>

</div>

`).join("")}

</div>
`;

window.currentResourceEntries=
resourceEntries;

show("#resources");

}


/* =====================================================
   RESOURCE
===================================================== */

function openResource(index){

const section =
window.currentResourceEntries[index];

const items =
section.items || [];

const title =
formatResourceName(section.name);

$("#resourceContent").innerHTML=`

<button
class="back-button"
onclick="openSubject(${(
currentTerm.subjects || []
).indexOf(currentSubject)})"
>
← ${currentSubject.name || "SUBJECT"}
</button>

<div class="section-header">

<div>

<small>
RESOURCE SECTION
</small>

<h2>
${title}
</h2>

</div>

<span>
${items.length} FILES
</span>

</div>

<div class="resource-list">

${items.map((item,i)=>{

const name =
typeof item === "string"
? item
: item.name ||
item.title ||
`FILE ${i+1}`;

const url =
typeof item === "object"
? item.url ||
item.link ||
item.file ||
"#"
: item;

return `

<div
class="resource-row"
onclick="openFile('${escapeAttribute(url)}')"
>

<div class="resource-index">
${String(i+1).padStart(2,"0")}
</div>

<div class="resource-name">
${name}
</div>

<div class="resource-count">
OPEN →
</div>

</div>

`;

}).join("")}

</div>
`;

}


/* =====================================================
   FILE
===================================================== */

function openFile(url){

if(!url || url==="#"){

alert(
"هذا الملف لسه ملوش رابط في data.js."
);

return;

}

window.open(
url,
"_blank",
"noopener,noreferrer"
);

}


/* =====================================================
   SEARCH
===================================================== */

function openSearch(){

show("#searchPage");

setTimeout(()=>{

$("#searchInput").focus();

},300);

}


function performSearch(){

const query =
$("#searchInput")
.value
.toLowerCase()
.trim();

const result =
$("#searchResults");

if(!query){

result.innerHTML="";

return;

}

const years =
getYears();

const matches=[];

years.forEach((year,yi)=>{

const terms =
year.terms ||
year.semesters ||
[];

terms.forEach((term,ti)=>{

(term.subjects || []).forEach(
(subject,si)=>{

const name =
(subject.name ||
subject.title ||
"")
.toLowerCase();

if(name.includes(query)){

matches.push({

year,
term,
subject,
yi,
ti,
si

});

}

});

});

});


result.innerHTML=

matches.length

?

matches.map(
(match,mi)=>`

<div
class="search-item"
onclick="
openYear(
getYears()[${match.yi}],
${match.yi}
);
setTimeout(
()=>openTerm(${match.ti}),
100
);
"
>

<strong>
${match.subject.name ||
match.subject.title}
</strong>

<small>
${match.year.name || ""}
 /
${match.term.name || ""}
</small>

</div>

`
).join("")

:

`

<div class="search-item">

<strong>
NO RESULTS
</strong>

<small>
Try another search term.
</small>

</div>

`;

}


/* =====================================================
   NAVIGATION
===================================================== */

function backToTerms(){

show("#terms");

}


function backToSubjects(){

show("#subjects");

}


/* =====================================================
   MOBILE MENU
===================================================== */

function toggleMobileMenu(){

const menu =
$("#mobileMenu");

const visible =
getComputedStyle(menu)
.display !== "none";

menu.style.display =
visible ? "none" : "flex";

}


/* =====================================================
   FORMAT
===================================================== */

function formatResourceName(name){

return String(name)

.replace(/[_-]/g," ")

.replace(/\b\w/g,
letter=>letter.toUpperCase());

}


function escapeAttribute(value){

return String(value)

.replace(/\\/g,"\\\\")
.replace(/'/g,"\\'");

}


/* =====================================================
   TOUCH EXPERIENCE
===================================================== */

let touchStartX=0;
let touchStartY=0;

document.addEventListener(
"touchstart",
e=>{

touchStartX =
e.touches[0].clientX;

touchStartY =
e.touches[0].clientY;

},
{
passive:true
}
);


/* subtle mobile camera movement */

document.addEventListener(
"touchmove",
e=>{

if(window.innerWidth>700)
return;

const x =
e.touches[0].clientX;

const y =
e.touches[0].clientY;

const plan =
document.querySelector(
".hero-plan"
);

if(plan){

const dx =
(x / window.innerWidth -.5)*15;

const dy =
(y / window.innerHeight -.5)*15;

plan.style.transform=
`
translateY(-50%)
translate(${dx}px,${dy}px)
rotate(-5deg)
`;

}

},
{
passive:true
}
);
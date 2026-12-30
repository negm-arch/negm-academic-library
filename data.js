// عدّل الملف ده بس علشان تضيف المواد والملفات
// url: لينك Google Drive (مشاركة: أي حد معاه اللينك) أو مسار ملف زي files/a.pdf
// img: true لو الملف صورة

const CATS = ["محاضرات","كتب PDF","صور","رسومات","ملخصات","امتحانات سابقة","مراجع","تمارين"];

// مادة تجريبية. بدّل url الفاضي باللينك الحقيقي
const S = (name, title) => ({
  name,
  title,
  sections: {
    "محاضرات":  [{ name: "محاضرة تجريبية ١", url: "" }, { name: "محاضرة تجريبية ٢", url: "" }],
    "كتب PDF": [{ name: "كتاب تجريبي", url: "" }],
    "صور":      [{ name: "صورة تجريبية", url: "", img: true }],
    "رسومات": [],
    "ملخصات": [],
    "امتحانات سابقة": [],
    "مراجع": [],
    "تمارين": []
  }
});

const data = {
  years: [
    { name: "سنة أولى", title: "FIRST YEAR", description: "Foundation, drawing, design and the first steps into architectural thinking.", image: "images/year1.jpg", color: "#0fb9b1", terms: [
      { subjects: [S("تصميم معماري ١", "ARCHITECTURAL DESIGN 1"), S("رسم معماري", "ARCHITECTURAL DRAWING"), S("تاريخ العمارة ١", "HISTORY OF ARCHITECTURE 1")] },
      { subjects: [S("تصميم معماري ٢", "ARCHITECTURAL DESIGN 2"), S("إنشاء معماري ١", "BUILDING CONSTRUCTION 1"), S("الإظهار المعماري", "ARCHITECTURAL PRESENTATION")] } ] },
    { name: "سنة تانية", title: "SECOND YEAR", description: "Developing architectural thinking, composition and spatial design.", image: "images/year2.jpg", color: "#8854d0", terms: [
      { subjects: [S("تصميم معماري ٣", "ARCHITECTURAL DESIGN 3"), S("إنشاء معماري ٢", "BUILDING CONSTRUCTION 2"), S("نظريات العمارة", "ARCHITECTURE THEORIES")] },
      { subjects: [S("تصميم معماري ٤", "ARCHITECTURAL DESIGN 4"), S("تاريخ العمارة ٢", "HISTORY OF ARCHITECTURE 2"), S("الحاسب في العمارة", "COMPUTING IN ARCHITECTURE")] } ] },
    { name: "سنة تالتة", title: "THIRD YEAR", description: "Advanced architectural design, construction and architectural systems.", image: "images/year3.jpg", color: "#f7831f", terms: [
      { subjects: [S("تصميم معماري ٥", "ARCHITECTURAL DESIGN 5"), S("تخطيط عمراني", "URBAN PLANNING"), S("رسومات تنفيذية ١", "WORKING DRAWINGS 1")] },
      { subjects: [S("تصميم معماري ٦", "ARCHITECTURAL DESIGN 6"), S("التحكم البيئي", "ENVIRONMENTAL CONTROL"), S("رسومات تنفيذية ٢", "WORKING DRAWINGS 2")] } ] },
    { name: "سنة رابعة", title: "FOURTH YEAR", description: "Professional architectural thinking, research and advanced design.", image: "images/year4.jpg", color: "#e0245e", terms: [
      { subjects: [S("تصميم معماري ٧", "ARCHITECTURAL DESIGN 7"), S("تصميم عمراني", "URBAN DESIGN"), S("اقتصاديات البناء", "BUILDING ECONOMICS")] },
      { subjects: [S("مشروع التخرج", "GRADUATION PROJECT"), S("ممارسة المهنة", "PROFESSIONAL PRACTICE"), S("الإسكان", "HOUSING")] } ] }
  ]
};

const YEARS = data.years;

window.data = data;

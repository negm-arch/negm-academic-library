// عدّل الملف ده بس علشان تضيف المواد والملفات
// url: لينك Google Drive (مشاركة: أي حد معاه اللينك) أو مسار ملف زي files/a.pdf
// img: true لو الملف صورة

const CATS = ["محاضرات","كتب PDF","صور","رسومات","ملخصات","امتحانات سابقة","مراجع","تمارين"];

// مادة تجريبية. بدّل url الفاضي باللينك الحقيقي
const S = name => ({
  name,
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
      { subjects: [S("تصميم معماري ١"), S("رسم معماري"), S("تاريخ العمارة ١")] },
      { subjects: [S("تصميم معماري ٢"), S("إنشاء معماري ١"), S("الإظهار المعماري")] } ] },
    { name: "سنة تانية", title: "SECOND YEAR", description: "Developing architectural thinking, composition and spatial design.", image: "images/year2.jpg", color: "#8854d0", terms: [
      { subjects: [S("تصميم معماري ٣"), S("إنشاء معماري ٢"), S("نظريات العمارة")] },
      { subjects: [S("تصميم معماري ٤"), S("تاريخ العمارة ٢"), S("الحاسب في العمارة")] } ] },
    { name: "سنة تالتة", title: "THIRD YEAR", description: "Advanced architectural design, construction and architectural systems.", image: "images/year3.jpg", color: "#f7831f", terms: [
      { subjects: [S("تصميم معماري ٥"), S("تخطيط عمراني"), S("رسومات تنفيذية ١")] },
      { subjects: [S("تصميم معماري ٦"), S("التحكم البيئي"), S("رسومات تنفيذية ٢")] } ] },
    { name: "سنة رابعة", title: "FOURTH YEAR", description: "Professional architectural thinking, research and advanced design.", image: "images/year4.jpg", color: "#e0245e", terms: [
      { subjects: [S("تصميم معماري ٧"), S("تصميم عمراني"), S("اقتصاديات البناء")] },
      { subjects: [S("مشروع التخرج"), S("ممارسة المهنة"), S("الإسكان")] } ] }
  ]
};

const YEARS = data.years;

window.data = data;

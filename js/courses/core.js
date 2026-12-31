// ابزارهای ساخت درس. هر دوره یک فایل جدا در همین پوشه است.
// choice: چندگزینه‌ای | fill: جای خالی (___ در کد) | order: مرتب کردن خط‌ها (به ترتیب درست نوشته می‌شوند)
const COURSES = {};
const choice = (q, code, options, answer, tip) => ({ type: 'choice', q, code, options, answer, tip });
const fill = (q, code, options, answer, tip) => ({ type: 'fill', q, code, options, answer, tip });
const order = (q, lines, tip) => ({ type: 'order', q, lines, tip });

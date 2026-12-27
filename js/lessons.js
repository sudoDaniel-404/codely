// محتوای درس‌ها: برای اضافه کردن درس جدید فقط همین فایل را ویرایش کنید.
// type: choice (چندگزینه‌ای) | fill (جای خالی، ___ در کد) | order (مرتب کردن خط‌ها)
const choice = (q, code, options, answer, tip) => ({ type: 'choice', q, code, options, answer, tip });
const fill = (q, code, options, answer, tip) => ({ type: 'fill', q, code, options, answer, tip });
const order = (q, lines, tip) => ({ type: 'order', q, lines, tip }); // lines به ترتیب درست

const LESSONS = [
  { id: 'print', title: 'اولین کد', icon: '👋', intro: 'دستور console.log هر چیزی را در خروجی چاپ می‌کند. متن باید داخل کوتیشن باشد.', questions: [
    choice('این کد چه چیزی چاپ می‌کند؟', 'console.log("سلام");', ['سلام', 'console', '"log"'], 0, 'محتوای داخل کوتیشن چاپ می‌شود.'),
    fill('کد را کامل کن تا متن چاپ شود.', 'console.___("Codely");', ['log', 'print', 'write'], 0, 'در JavaScript از console.log استفاده می‌کنیم.'),
    choice('کدام خط درست است؟', '', ['console.log("Hi");', 'console.log(Hi");', 'consol.log("Hi");'], 0, 'املای console و هر دو کوتیشن مهم است.'),
    choice('خروجی چیست؟', 'console.log(2 + 3);', ['5', '2 + 3', '23'], 0, 'عددها بدون کوتیشن محاسبه می‌شوند.'),
    order('خط‌ها را طوری بچین که ۱، ۲، ۳ چاپ شود.', ['console.log(1);', 'console.log(2);', 'console.log(3);'], 'کد از بالا به پایین اجرا می‌شود.'),
  ]},
  { id: 'vars', title: 'متغیرها', icon: '📦', intro: 'متغیر مثل یک جعبه‌ی اسم‌دار است. با let ساخته می‌شود و مقدارش قابل تغییر است؛ const ثابت می‌ماند.', questions: [
    fill('یک متغیر بساز.', '___ age = 12;', ['let', 'var=', 'make'], 0, 'با let متغیر تعریف می‌کنیم.'),
    choice('خروجی چیست؟', 'let x = 4;\nx = 9;\nconsole.log(x);', ['9', '4', 'x'], 0, 'آخرین مقدار باقی می‌ماند.'),
    choice('برای مقداری که تغییر نمی‌کند کدام بهتر است؟', '', ['const', 'let', 'log'], 0, 'const یعنی ثابت.'),
    order('اول متغیر را بساز، بعد تغییرش بده، بعد چاپ کن.', ['let score = 0;', 'score = 10;', 'console.log(score);'], 'متغیر باید قبل از استفاده ساخته شود.'),
    fill('نام را چاپ کن.', 'const name = "Ali";\nconsole.log(___);', ['name', '"name"', 'Ali'], 0, 'بدون کوتیشن، مقدار متغیر خوانده می‌شود.'),
  ]},
  { id: 'types', title: 'متن و عدد', icon: '🔤', intro: 'متن (string) داخل کوتیشن است و عدد (number) بدون کوتیشن. با + می‌شود متن‌ها را به هم چسباند.', questions: [
    choice('کدام یک متن (string) است؟', '', ['"42"', '42', 'true'], 0, 'کوتیشن آن را به متن تبدیل می‌کند.'),
    choice('خروجی چیست؟', 'console.log("2" + "3");', ['23', '5', '2+3'], 0, 'متن‌ها به هم می‌چسبند.'),
    fill('دو متن را به هم بچسبان.', 'console.log("Code" ___ "ly");', ['+', '&', ','], 0, 'عملگر + متن‌ها را وصل می‌کند.'),
    choice('خروجی چیست؟', 'console.log("Hello".length);', ['5', '4', 'Hello'], 0, 'length تعداد حروف است.'),
    choice('نوع مقدار true چیست؟', '', ['boolean', 'string', 'number'], 0, 'true و false مقدارهای منطقی هستند.'),
  ]},
  { id: 'if', title: 'شرط‌ها', icon: '🚦', intro: 'با if فقط وقتی شرط درست باشد کد اجرا می‌شود. else حالت دیگر است.', questions: [
    fill('شرط را بنویس.', '___ (age >= 18) {\n  console.log("بزرگسال");\n}', ['if', 'for', 'let'], 0, 'if یعنی «اگر».'),
    choice('خروجی چیست؟', 'let n = 3;\nif (n > 5) {\n  console.log("A");\n} else {\n  console.log("B");\n}', ['B', 'A', 'هیچ‌کدام'], 0, '۳ بزرگ‌تر از ۵ نیست.'),
    choice('کدام برای «برابر بودن» است؟', '', ['===', '=', '=>'], 0, '= مقداردهی است و === مقایسه.'),
    order('یک if و else درست بساز.', ['if (rain) {', '  console.log("چتر");', '} else {', '  console.log("آفتاب");', '}'], 'else بعد از بسته شدن if می‌آید.'),
    choice('خروجی چیست؟', 'console.log(10 % 3 === 1);', ['true', 'false', '1'], 0, '% باقی‌مانده‌ی تقسیم است.'),
  ]},
  { id: 'loops', title: 'حلقه‌ها', icon: '🔁', intro: 'حلقه‌ی for یک کار را چند بار تکرار می‌کند: شروع؛ شرط؛ قدم.', questions: [
    fill('حلقه را بساز.', '___ (let i = 0; i < 3; i++) {\n  console.log(i);\n}', ['for', 'if', 'loop'], 0, 'حلقه با for شروع می‌شود.'),
    choice('چند بار چاپ می‌شود؟', 'for (let i = 0; i < 4; i++) {\n  console.log("Hi");\n}', ['4', '3', '5'], 0, 'i برابر ۰ تا ۳ است.'),
    choice('خروجی به ترتیب چیست؟', 'for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}', ['1 2 3', '0 1 2', '1 2'], 0, 'شرط <= خود ۳ را هم شامل می‌شود.'),
    fill('i را هر بار یکی زیاد کن.', 'for (let i = 0; i < 5; ___) {}', ['i++', 'i--', 'i+'], 0, '++ یعنی یکی اضافه کن.'),
    order('جمع ۱ تا ۳ را حساب کن.', ['let sum = 0;', 'for (let i = 1; i <= 3; i++) {', '  sum = sum + i;', '}', 'console.log(sum);'], 'متغیر جمع بیرون از حلقه ساخته می‌شود.'),
  ]},
];

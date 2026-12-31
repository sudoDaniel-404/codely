<div align="center">

<img src="assets/mascot/black/cheer.png" width="170" alt="مسکات Codely">

# 🚀 Codely | کدلی

### Learn to Code by Playing 🎮

<img src="assets/icons/js.png" width="44" alt="JavaScript"> <img src="assets/icons/python.png" width="44" alt="Python"> <img src="assets/icons/csharp.png" width="44" alt="C#"> <img src="assets/icons/java.png" width="44" alt="Java"> <img src="assets/icons/rust.png" width="44" alt="Rust"> <img src="assets/icons/linux.png" width="44" alt="Linux">

<h3 dir="rtl"><a href="https://sudodaniel-404.github.io/codely/">🌍 اجرای آنلاین Codely</a></h3>

</div>

<div dir="rtl">

**Codely** یک بازی آموزشی فارسی به سبک دولینگو است که برنامه‌نویسی را مرحله‌به‌مرحله و با بازی آموزش می‌دهد. به جای خواندن تئوری خشک، سؤال حل کن، کد را کامل کن و مرحله‌های بعدی را باز کن.

## ✨ ویژگی‌ها

- 📚 شش دوره، ۶۰ مرحله و ۳۰۰ سؤال
- 🧩 سه نوع تمرین: چندگزینه‌ای، جای خالی و مرتب کردن کد
- 🗺️ مسیر مرحله‌ای؛ هر درس بعد از درس قبلی باز می‌شود
- ❤️ پنج قلب در هر درس؛ سؤال اشتباه دوباره پرسیده می‌شود
- ⭐ امتیاز و 🔥 روزهای پیوسته
- 🧒 مسکات اختصاصی با دو لباس مشکی و زرد
- 🔊 جلوه‌های صوتی و موسیقی پس‌زمینه
- 💾 ذخیره‌ی خودکار پیشرفت در مرورگر
- 📱 مناسب موبایل و دسکتاپ، بدون نیاز به نصب

## 📚 دوره‌ها

| دوره | بخش ۱: مبانی | بخش ۲: گام بعدی |
|---|---|---|
| **JavaScript&lrm;** | اولین کد، متغیرها، متن و عدد، شرط‌ها، حلقه‌ها | آرایه‌ها، تابع‌ها، شیءها، کار با متن، map و filter |
| **Python&lrm;** | اولین کد، متغیرها، متن و عدد، شرط‌ها، حلقه‌ها | لیست‌ها، تابع‌ها، دیکشنری، کار با متن، کنترل حلقه |
| **C#&lrm;** | اولین کد، متغیرها، نوع داده‌ها، شرط‌ها، حلقه‌ها | آرایه‌ها، متدها، لیست‌ها، کار با متن، کلاس‌ها |
| **Java&lrm;** | اولین کد، متغیرها، نوع داده‌ها، شرط‌ها، حلقه‌ها | آرایه‌ها، متدها، کار با متن، ArrayList، کلاس‌ها |
| **Rust&lrm;** | اولین کد، متغیرها، نوع داده‌ها، شرط‌ها، حلقه‌ها | تابع‌ها، مالکیت، وکتورها، ساختارها، match و Option |
| **Linux&lrm;** | گشت‌وگذار، فایل و پوشه، خواندن و جستجو، دسترسی‌ها، برنامه‌ها | کار با متن، متغیرهای محیطی، شبکه، نصب برنامه، فشرده‌سازی و مالکیت |

## 🛠️ تکنولوژی‌ها

HTML و CSS و JavaScript خالص، بدون فریم‌ورک و مرحله‌ی build. صداها با Web Audio ساخته می‌شوند و پیشرفت در `localStorage` ذخیره می‌شود.

## 🚀 اجرای پروژه

مخزن را دریافت کنید و فایل `index.html` را در مرورگر باز کنید:

<div dir="ltr">

```bash
git clone https://github.com/sudoDaniel-404/codely.git
cd codely
```

</div>

> فونت وزیرمتن از Google Fonts بارگیری می‌شود؛ بدون اینترنت، فونت سیستم استفاده می‌شود.

## 📂 ساختار پروژه

<div dir="ltr">

```text
codely/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js          # game logic and screens
│   ├── sound.js        # sound effects and music
│   └── courses/        # core.js + one file per course
├── assets/
│   ├── mascot/         # black and yellow outfits
│   ├── icons/
│   ├── bg.jpg
│   └── bg-portrait.jpg
└── README.md
```

</div>

## ➕ افزودن درس جدید

در فایل دوره (مثلاً `js/courses/python.js`) یک درس با `id` یکتا به آرایه‌ی `lessons` اضافه کنید:

<div dir="ltr">

```js
{
  id: 'py-tuples', title: 'تاپل‌ها', icon: 'books',
  intro: 'تاپل بعد از ساخت تغییر نمی‌کند.',
  questions: [
    choice('خروجی چیست؟', 't = (1, 2)\nprint(t[0])',
      ['1', '2', '0'], 0, 'اندیس از 0 شروع می‌شود.'),
    fill('طول تاپل را چاپ کن.', 'print(___((1, 2)))',
      ['len', 'size', 'count'], 0, 'len طول را می‌دهد.'),
    order('تاپل بساز و چاپ کن.',
      ['t = (1, 2)', 'print(t)'], 'اول ساخت، بعد چاپ.'),
  ],
},
```

</div>

- در `choice` و `fill`، عدد بعد از گزینه‌ها شماره‌ی گزینه‌ی درست است (از صفر). ترتیب گزینه‌ها هنگام بازی تصادفی می‌شود.
- در `order`، خط‌ها را به ترتیب درست بنویسید.
- `icon` نام یکی از تصویرهای `assets/icons` است (بدون پسوند `png`).

## 🎯 هدف پروژه

هدف Codely این است که یادگیری برنامه‌نویسی را از یک فعالیت پیچیده و خسته‌کننده به تجربه‌ای جذاب و لذت‌بخش تبدیل کند.

## 🤝 مشارکت

از پیشنهادها، گزارش باگ‌ها و مشارکت در توسعه پروژه استقبال می‌کنیم.

1. پروژه را Fork کنید.
2. تغییرات خود را اعمال کنید.
3. یک Pull Request ارسال کنید.

## 📜 License

این پروژه برای اهداف آموزشی و یادگیری توسعه داده شده است.

</div>

---

<div align="center">

**Code. Play. Learn. Repeat.** ❤️

**Made with ❤️ by sudoDaniel-404**

</div>

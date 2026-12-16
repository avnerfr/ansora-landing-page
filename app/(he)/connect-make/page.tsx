import type { Metadata } from "next";

const MAKE_URL = "https://www.make.com/en";
const GROW_DOCS = "https://developers.grow.business/docs/grow-app-for-make";
const GROW_WEBHOOKS = "https://grow-il.readme.io/docs/webhooks";

export const metadata: Metadata = {
  title: "חיבור Grow עם Make – אנסורה",
  description: "מדריך שלב אחר שלב ליצירת דרישת תשלום אוטומטית דרך Grow ו-Make.",
};

const steps: { title: string; body: string }[] = [
  { title: "התחברו ל-Make", body: "היכנסו ל-make.com, צרו משתמש או התחברו למשתמש קיים." },
  { title: "צרו Scenario חדש", body: "בפעם הראשונה לחצו על הפלוס הסגול שעל המסך. אם כבר יש לכם חשבון, לחצו על Create scenario בצד ימין." },
  { title: "חפשו GROW", body: "בשורת החיפוש הקלידו GROW ובחרו באפליקציה Grow." },
  { title: "בחרו Create Payment Link", body: "מתוך רשימת הפעולות בחרו Create Payment Link." },
  { title: "צרו חיבור", body: "לחצו על Create a connection." },
  { title: "בחרו סוג חיבור", body: "Grow Sandbox היא סביבת בדיקות: אפשר להזין פרטי אשראי והם לא יחויבו. שאר אמצעי התשלום (ביט, Apple Pay, Google Pay) יחויבו בפועל. Grow היא סביבת אמת." },
  { title: "הזינו פרטי חשבון", body: "מספר תעודת זהות או ח.פ שמקושר לחשבון (לא מספר החשבון) ומספר הנייד המקושר לחשבון, ואז לחצו Save." },
  { title: "אמתו קוד", body: "יישלח קוד לנייד. הזינו אותו בחלונית שנפתחת." },
  { title: "מלאו את פרטי דרישת התשלום", body: "מלאו את הפרמטרים של הקריאה ולחצו Save. כדי לקבל את הקישור ולהציג אותו בעצמכם, בחרו ב-Sending Mode את האפשרות none." },
  { title: "הריצו את הקריאה", body: "לחצו על Run once. הקישור לתשלום יישלח בסמס או במייל, או יופיע ב-OUTPUT בשדה URL אם בחרתם none." },
  { title: "אשרו את העסקה", body: "אחרי שהתשלום בוצע, הוסיפו קריאה בשם Approve Transaction עם הפרמטרים שחזרו לשרת שלכם (notify URL) ולחצו Save. העסקה מעובדת גם בלי אישור, אבל חיווים שלא אושרו עלולים להישלח שוב." },
];


const prerequisites = [
  "חשבון Grow פעיל וחשבון Make.",
  "מספר תעודת זהות או ח.פ של החשבון ב-Grow (לא מספר חשבון הבנק).",
  "מספר נייד שמקושר לחשבון, ושהטלפון זמין לקבלת קוד אימות.",
];

const modules: [string, string][] = [
  ["Create Payment Link", "יוצר דרישת תשלום או עמוד תשלום חד־פעמי."],
  ["Get Payment Link Info", "שולף פרטים על קישור תשלום קיים."],
  ["Approve Transaction", "מאשר שהחיווי על העסקה התקבל בשרת שלכם."],
  ["Settle Suspended Transaction", "גובה עסקה שאושרה מראש (J4/J5)."],
  ["Refund Transaction", "זיכוי מלא או חלקי. בעסקה מאותו יום אפשר רק זיכוי מלא."],
  ["Notify URL Webhook", "טריגר שמקבל חיווי על עסקאות ומפעיל צעדים נוספים."],
];

const sandbox = [
  "כרטיסי בדיקה (בסנדבוקס בלבד): 4580458045804580 (תשלום אחד בלבד, שימושי לבדיקת כשל בתשלומים), 4580000000000000, 4580111111111121.",
  "כרטיסי אשראי בסנדבוקס לא מחויבים. ארנקים חיצוניים (ביט, Apple Pay, Google Pay, PayBox) עלולים להיות חיוב אמיתי, ואז יש לזכות אותם.",
  "חשבון הסנדבוקס מוגדר עם מע״מ, לכן התנהגות של פטור ממע״מ נבדקת רק בסביבת אמת.",
  "עסקאות סנדבוקס לא מופיעות בחשבון האמיתי, ושם העסק יוצג כ-MAKE.",
];

const limits = [
  "ביטול הוראת קבע מתבצע באתר Grow.",
  "את לוגו העסק מגדירים באתר Grow בלבד.",
  "אי אפשר לערוך קישור תשלום קיים דרך Make, רק בממשק של Grow.",
];

const troubleshooting = [
  "לא מצליחים להתחבר: ודאו שהזנתם מספר זהות או ח.פ (ולא מספר חשבון בנק) ואת הנייד איתו נכנסים ל-Grow. אם זה לא עוזר, פנו לתמיכה של Grow.",
  "עסקה חסרה: בדקו אם נוצרה בסנדבוקס במקום בסביבת אמת.",
  "מעבר לסביבת אמת: צרו או בחרו חיבור מסוג Grow ולא Grow Sandbox.",
];

export default function ConnectMakePage() {
  return (
    <main className="cm">
      <header className="cm-head">
        <h1>חיבור Grow עם Make</h1>
        <p>
          החיבור יוצר אוטומטית דרישת תשלום מותאמת אישית ללקוח, או עמוד חיוב חד־פעמי שתציגו לו בעצמכם.
        </p>
        <a className="btn btn-primary blueprint cm-cta" href={MAKE_URL} target="_blank" rel="noopener">
          <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
          התחברות ל-Make
        </a>
      </header>
      <section className="cm-sec">
        <h2>לפני שמתחילים</h2>
        <ul>{prerequisites.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
      <ol className="cm-steps">
        {steps.map((s) => (
          <li key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
      <section className="cm-sec">
        <h2>המודולים הזמינים</h2>
        <ul>{modules.map(([n, d]) => <li key={n}><strong dir="ltr">{n}</strong>: {d}</li>)}</ul>
      </section>
      <section className="cm-sec">
        <h2>הערות על סביבת הבדיקות</h2>
        <ul>{sandbox.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
      <section className="cm-sec">
        <h2>מגבלות</h2>
        <ul>{limits.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
      <section className="cm-sec">
        <h2>פתרון בעיות</h2>
        <ul>{troubleshooting.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
      <p className="cm-foot">
        לפרטים נוספים: <a href={GROW_DOCS} target="_blank" rel="noopener">תיעוד Grow ל-Make</a> · <a href={GROW_WEBHOOKS} target="_blank" rel="noopener">Webhooks</a>
      </p>
    </main>
  );
}

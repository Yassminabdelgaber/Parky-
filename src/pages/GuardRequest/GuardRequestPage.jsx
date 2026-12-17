import { useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import Reveal from "../../components/Reveal/Reveal.jsx";
import "./GuardRequestPage.css";

export default function GuardRequestPage() {
  const { isRTL } = useLang();
  const ar = isRTL;
  const [form, setForm] = useState({ name: "", phone: "", garage: "", email: "", notes: "" });
  const [sent, setSent] = useState(false);
  const copy = ar ? {
    crumb: "طلب حساب حارس", eyebrow: "حسابات فريق التشغيل", title: "خلّي فريق الجراج جاهز مع Parky", sub: "قدّم طلب حساب الحارس، وفريق Parky هيراجع البيانات ويتواصل معاك لاستكمال التفعيل.",
    name: "اسم الحارس بالكامل", phone: "رقم موبايل الحارس", garage: "اسم الجراج", email: "البريد الإلكتروني (اختياري)", notes: "ملاحظات إضافية (اختياري)",
    send: "إرسال طلب الحساب", sent: "تم تسجيل الطلب بنجاح", sentSub: "طلبك اتسجل على الواجهة التجريبية. اربط النموذج بخدمة الـ Backend لاستقبال الطلبات فعليًا.", back: "العودة للرئيسية", required: "من فضلك املأ الاسم ورقم الموبايل واسم الجراج.", note: "إرسال الطلب لا ينشئ حسابًا تلقائيًا؛ يتم تفعيل الحساب بعد مراجعة إدارة Parky."
  } : {
    crumb: "Guard account request", eyebrow: "Garage operations team", title: "Get your garage team ready with Parky", sub: "Request a guard account. The Parky team will review the details and contact you to complete activation.",
    name: "Guard full name", phone: "Guard mobile number", garage: "Garage name", email: "Email (optional)", notes: "Additional notes (optional)",
    send: "Submit account request", sent: "Request submitted", sentSub: "Your request has been recorded in this demo interface. Connect the form to your backend to receive requests for real.", back: "Back to home", required: "Please complete the guard name, mobile number and garage name.", note: "Submitting this request does not create an account automatically. Activation follows Parky admin review."
  };
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); if (!form.name.trim() || !form.phone.trim() || !form.garage.trim()) return; setSent(true); };

  return <main className="guard-request" dir={ar ? "rtl" : "ltr"}>
    <section className="guard-request__hero">
      <div className="guard-request__orb guard-request__orb--one" /><div className="guard-request__orb guard-request__orb--two" />
      <div className="container guard-request__layout">
        <Reveal className="guard-request__intro" variant={ar ? "right" : "left"}>
          <Link className="guard-request__crumb" to="/">Parky <span>/</span> {copy.crumb}</Link>
          <span className="guard-request__eyebrow">{copy.eyebrow}</span>
          <h1>{copy.title}</h1><p>{copy.sub}</p>
          <div className="guard-request__mini"><span>✓</span>{copy.note}</div>
        </Reveal>
        <Reveal className="guard-request__panel" variant="zoom" delay={120}>
          {sent ? <div className="guard-request__success"><span className="guard-request__check">✓</span><h2>{copy.sent}</h2><p>{copy.sentSub}</p><Link to="/" className="guard-request__submit">{copy.back}</Link></div> : <form onSubmit={submit}>
            <div className="guard-request__panel-head"><span className="guard-request__icon">P</span><div><h2>{copy.crumb}</h2><p>{ar ? "املأ البيانات التالية لطلب الحساب" : "Fill in the details to request access"}</p></div></div>
            <label>{copy.name}<input name="name" value={form.name} onChange={change} required placeholder={ar ? "اسم الحارس" : "Guard name"} /></label>
            <label>{copy.phone}<input name="phone" type="tel" value={form.phone} onChange={change} required placeholder="+20 1X XXX XXXX" /></label>
            <label>{copy.garage}<input name="garage" value={form.garage} onChange={change} required placeholder={ar ? "اسم الجراج" : "Garage name"} /></label>
            <label>{copy.email}<input name="email" type="email" value={form.email} onChange={change} placeholder="name@example.com" /></label>
            <label>{copy.notes}<textarea name="notes" value={form.notes} onChange={change} rows="3" /></label>
            <button type="submit" className="guard-request__submit">{copy.send}<span>←</span></button>
          </form>}
        </Reveal>
      </div>
    </section>
  </main>;
}

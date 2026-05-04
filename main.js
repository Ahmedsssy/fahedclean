(() => {
  const WHATSAPP_NUMBER = "966530820175"; // TODO: ضع رقم واتساب الحقيقي بدون +

  const buildWhatsAppLink = (message) => {
    const base = `https://wa.me/${WHATSAPP_NUMBER}`;
    const text = encodeURIComponent(message);
    return `${base}?text=${text}`;
  };

  const messages = {
    hero: "السلام عليكم، أبغى حجز خدمة من فهد كلين. ممكن التفاصيل والأسعار؟",
    contact: "السلام عليكم، أبغى استفسار/حجز عبر واتساب. ممكن أقرب موعد؟",
    "pricing-apartment": "السلام عليكم، أبغى حجز تنظيف شقة (399 SAR). ممكن أقرب موعد؟",
    "pricing-villa": "السلام عليكم، أبغى تنظيف فيلا (1300 SAR). ممكن تفاصيل الخدمة وتحديد الموعد؟",
    "pricing-pest": "السلام عليكم، أبغى مكافحة حشرات (ابتداءً من 199 SAR). ممكن معاينة/عرض سعر؟",
    "offer-mosque": "السلام عليكم، أبغى خدمة غسيل وتنظيف مسجد مع عرض الخصم 40%. ممكن التفاصيل؟",
  };

  const assignWhatsApp = (el, key) => {
    if (!el) return;
    const msg = messages[key] ?? messages.contact;
    const href = buildWhatsAppLink(msg);
    el.setAttribute("href", href);
    el.setAttribute("target", "_blank");
  };

  // Floating / hero / contact buttons
  assignWhatsApp(document.getElementById("whatsappFloat"), "contact");
  assignWhatsApp(document.getElementById("whatsappHero"), "hero");
  assignWhatsApp(document.getElementById("whatsappContact"), "contact");

  // Any CTA with data-whatsapp
  document.querySelectorAll("[data-whatsapp]").forEach((el) => {
    const key = el.getAttribute("data-whatsapp") || "contact";
    assignWhatsApp(el, key);
  });

  // Scroll reveal
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();


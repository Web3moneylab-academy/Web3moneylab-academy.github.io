(() => {
  "use strict";
  const cfg = window.BUSINESS_CONFIG || {};
  const byId = id => document.getElementById(id);
  const safe = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const name = cfg.name || "Your Business";
  const whatsapp = String(cfg.whatsapp || "").replace(/\D/g, "");
  const waUrl = whatsapp ? "https://wa.me/" + whatsapp : "#contact";
  document.documentElement.style.setProperty("--brand", cfg.primaryColor || "#0B1F3A");
  document.documentElement.style.setProperty("--accent", cfg.accentColor || "#16A34A");
  byId("brand-name").textContent = name;
  byId("footer-name").textContent = name;
  byId("hero-card-name").textContent = name;
  byId("hero-title").textContent = cfg.headline || name;
  byId("hero-tagline").textContent = cfg.tagline || "Tell customers what makes your business special.";
  byId("about-title").textContent = cfg.aboutTitle || "A business built around your needs.";
  byId("about-copy").textContent = cfg.about || "We are committed to helpful service, dependable quality and a great customer experience.";
  byId("category-label").textContent = (cfg.category || "general").replace(/-/g," ").toUpperCase() + " • WELCOME";
  byId("header-whatsapp").href = waUrl;
  byId("location-detail").textContent = cfg.location ? "Location: " + cfg.location : "";
  byId("email-detail").textContent = cfg.email ? "Email: " + cfg.email : "";
  byId("phone-detail").textContent = cfg.phone ? "Phone: " + cfg.phone : "";
  const products = Array.isArray(cfg.products) ? cfg.products : [];
  byId("product-list").innerHTML = products.length ? products.map((item, index) =>
    '<article class="product-card"><div class="product-icon" aria-hidden="true">✦</div><h3>' + safe(item.name) +
    '</h3><p>' + safe(item.description) + '</p><strong>' +
    (Number(item.price) > 0 ? safe(cfg.currency || "NGN") + " " + Number(item.price).toLocaleString() : "Ask for price") +
    '</strong><button class="button choose-item" type="button" data-index="' + index + '">Enquire about this</button></article>'
  ).join("") : '<p>Our offerings will be listed here soon. Contact us for more information.</p>';
  byId("product-list").addEventListener("click", event => {
    const button = event.target.closest(".choose-item");
    if (!button) return;
    const item = products[Number(button.dataset.index)];
    if (!item) return;
    byId("message-field").value = "I would like to enquire about: " + item.name + ". Please share more details.";
    byId("contact").scrollIntoView({behavior:"smooth"});
    byId("message-field").focus();
  });
  byId("enquiry-form").addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    const payload = {business:name,category:cfg.category || "general",name:values.name.trim(),phone:values.phone.trim(),message:values.message.trim()};
    const status = byId("form-status");
    const submit = byId("submit-button");
    const worker = String(cfg.workerUrl || "").trim();
    if (!worker) {
      if (!whatsapp) { status.textContent = "Demo mode: this sample form does not send enquiries. Replace the sample contact details and configure your own WhatsApp or Worker endpoint."; return; }
      const message = "Hello, I am " + payload.name + ". " + payload.message + " My phone: " + payload.phone;
      window.open(waUrl + "?text=" + encodeURIComponent(message), "_blank", "noopener");
      status.textContent = "Your WhatsApp message is ready. Please press Send in WhatsApp.";
      return;
    }
    try {
      submit.disabled = true;
      submit.textContent = "Sending…";
      status.textContent = "Submitting your enquiry…";
      const response = await fetch(worker, {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      if (!response.ok) throw new Error("Request failed");
      status.textContent = "Thank you! Your enquiry has been sent.";
      form.reset();
    } catch (_) {
      status.textContent = whatsapp ? "We could not submit online. Please contact the business on WhatsApp." : "We could not submit online. Please use the business contact details shown on this page.";
    } finally {
      submit.disabled = false;
      submit.textContent = "Send enquiry";
    }
  });
})();
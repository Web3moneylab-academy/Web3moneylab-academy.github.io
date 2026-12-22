(() => {
  const cfg = window.BUSINESS_CONFIG || {};
  const byId = id => document.getElementById(id);
  const safe = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  document.documentElement.style.setProperty("--brand", cfg.primaryColor || "#0B1F3A");
  byId("brand-name").textContent = cfg.name || "Your Business";
  byId("footer-name").textContent = cfg.name || "Your Business";
  byId("hero-title").textContent = cfg.name || "Welcome to our business";
  byId("hero-tagline").textContent = cfg.tagline || "Tell customers what makes your business special.";
  const wa = "https://wa.me/" + String(cfg.whatsapp || "").replace(/\D/g, "");
  byId("header-whatsapp").href = wa;
  byId("product-list").innerHTML = (cfg.products || []).map(item =>
    '<article class="product-card"><h3>' + safe(item.name) + '</h3><p>' + safe(item.description) +
    '</p><strong>' + (Number(item.price) > 0 ? safe(cfg.currency || "NGN") + " " + Number(item.price).toLocaleString() : "Ask for price") + '</strong></article>'
  ).join("");
  byId("enquiry-form").addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    const payload = {business: cfg.name || "Business", category: cfg.category || "general", ...values};
    const status = byId("form-status");
    const worker = String(cfg.workerUrl || "").trim();
    if (!worker) {
      const text = "Hello, I am " + values.name + ". " + values.message + " My phone: " + values.phone;
      window.open(wa + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      status.textContent = "Your WhatsApp message is ready. Please send it to the business.";
      return;
    }
    try {
      status.textContent = "Sending your enquiry…";
      const response = await fetch(worker, {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      if (!response.ok) throw new Error("Request failed");
      status.textContent = "Thank you! Your enquiry has been sent.";
      form.reset();
    } catch (_) {
      status.textContent = "We could not submit online. Please contact the business on WhatsApp.";
    }
  });
})();

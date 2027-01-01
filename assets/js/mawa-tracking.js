/* Mawa Ndiaye — mesure des interactions sortantes
   Les événements sont poussés dans dataLayer pour une future connexion à Google Tag Manager.
   Aucun identifiant, cookie ou donnée personnelle n'est collecté par ce script.
*/
(function () {
  window.dataLayer = window.dataLayer || [];
  document.addEventListener("click", function (event) {
    var link = event.target && event.target.closest ? event.target.closest("a[href]") : null;
    if (!link) return;

    var rawHref = link.getAttribute("href") || "";
    var url;
    try { url = new URL(rawHref, window.location.href); } catch (error) { return; }

    var eventName = "";
    var category = "";
    if (url.hostname === "amazon.com" || /(^|\\.)amazon\\./i.test(url.hostname)) {
      eventName = "amazon_outbound_click";
      category = "book_discovery";
    } else if (url.hostname === "wa.me" || url.hostname.indexOf("whatsapp.com") !== -1) {
      eventName = "whatsapp_contact_click";
      category = "contact";
    } else if (url.protocol === "mailto:") {
      eventName = "email_contact_click";
      category = "contact";
    } else if (url.hash === "#contact" || url.pathname === "/#contact") {
      eventName = "contact_section_click";
      category = "contact";
    }

    if (!eventName) return;
    window.dataLayer.push({
      event: eventName,
      event_category: category,
      link_domain: url.hostname || "internal",
      link_path: url.pathname || "",
      link_text: (link.innerText || link.getAttribute("aria-label") || "").trim().slice(0, 120),
      page_path: window.location.pathname
    });
  }, true);
})();

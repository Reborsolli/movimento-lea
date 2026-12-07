/* Movimento LEA — links e pequenas ações da página. */
/* ===== COLE AQUI OS LINKS REAIS (entre as aspas). Link vazio = botão "Em breve" ou item escondido ===== */
var LINKS = {
  transporte: "https://docs.google.com/forms/d/e/1FAIpQLSfyj8UjzOFEgw8VZx0YP-zvry3Bo3MftKdRRViGlJ79GF8uIw/viewform",   // Google Forms: transporte gratuito
  bpc: "https://docs.google.com/forms/d/e/1FAIpQLScwYaZcheG05ClPlWgKTvH2vv4q0yYWYyWzgJAp7ZIrpL2opQ/viewform",          // Google Forms: BPC e benefícios
  medicamentos: "https://docs.google.com/forms/d/e/1FAIpQLSePs2dGBKbNtmr54_3i7UIJ0MxheSL3Nu_spL7SutfB7pulDA/viewform", // Google Forms: medicamentos
  saude: "https://docs.google.com/forms/d/e/1FAIpQLSdUlhOWgkuzLicjhrgCh4x6uc_lUya_v6arq3tmhY936vrmTA/viewform",        // Google Forms: saúde e reabilitação
  drive: "https://drive.google.com/drive/folders/1UyqLHom4-0Qx6KdMV2sutV61VQ1IGKFu?usp=drive_link",        // Pasta do Google Drive
  whatsapp: "https://chat.whatsapp.com/DYaIVBXQe5f0KXhuRrqvcy",     // Link de convite do grupo
  instagram: "https://www.instagram.com/movimentolea",    // Perfil do Instagram
  youtube: "",      // Link do canal do YouTube (deixe vazio se não houver)
  email: "mailto:movimentoleabrasil@gmail.com"         // Endereço de e-mail
};

/* ======================================================================================================= */
document.querySelectorAll("[data-link]").forEach(function(a) {
  var u = LINKS[a.dataset.link];
  if (u) {
    a.href = u;
    a.hidden = false;
    if (u.indexOf("mailto:") === 0) {
      var m = document.getElementById("mailtxt");
      if (m) m.textContent = u.slice(7);
    } else {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
  } else if (a.classList.contains("btn")) {
    a.removeAttribute("href");
    a.setAttribute("aria-disabled", "true");
    a.classList.add("soon");
    a.textContent = "Em breve";
  }
});

document.querySelectorAll(".grp").forEach(function(g) {
  if (!g.querySelector("a:not([hidden])")) g.hidden = true;
});

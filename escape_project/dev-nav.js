// dev-nav.js — Navigation de développement du projet escape.
// À RETIRER une fois le projet terminé : supprimer ce fichier et les lignes
// <script src="../dev-nav.js"></script> insérées dans chaque page.
(function () {
  var PAGES = [
    ["INTRO/Lettredemission.html", "Ordres de Mission"],
    ["ALERTEALENTREEDUVILLAGE/Alerteauvillage.html", "Carte Topographique"],
    ["ALERTEALENTREEDUVILLAGE/index.html", "État-Major (index)"],
    ["ReponseAlerte/index.html", "Réponse à l'Alerte"],
    ["cipher/cyphertext.html", "Ciphertext"],
    ["puzzle/puzzle.html", "Puzzle"],
    ["relique/relic3d.html", "Relique 3D"],
    ["pix/village.html", "Village"]
  ];

  var idx = location.href.indexOf("/escape_project/");
  var base = idx >= 0 ? location.href.substring(0, idx + "/escape_project/".length) : "./";

  var btn = document.createElement("button");
  btn.textContent = "\uD83D\uDDFA Dev";
  btn.style.cssText = "position:fixed;bottom:12px;right:12px;z-index:99999;padding:8px 12px;font:14px sans-serif;background:#121c2b;color:#c5a059;border:1px solid #c5a059;border-radius:6px;cursor:pointer;opacity:0.85;";

  var panel = document.createElement("div");
  panel.style.cssText = "display:none;position:fixed;bottom:52px;right:12px;z-index:99999;background:#121c2b;border:1px solid #c5a059;border-radius:8px;padding:10px;max-height:70vh;overflow:auto;box-shadow:0 4px 20px rgba(0,0,0,0.5);";

  PAGES.forEach(function (p) {
    var a = document.createElement("a");
    a.href = base + p[0];
    a.textContent = p[1];
    a.style.cssText = "display:block;color:#e5c158;text-decoration:none;font:14px sans-serif;padding:6px 8px;border-bottom:1px solid rgba(197,160,89,0.2);";
    panel.appendChild(a);
  });

  btn.addEventListener("click", function () {
    panel.style.display = panel.style.display === "none" ? "block" : "none";
  });

  document.body.appendChild(btn);
  document.body.appendChild(panel);
})();

(()=>{var f=[{titre:"Azul",categorie:"famille",categorieLabel:"Famille",joueursMin:2,joueursMax:4,duree:"30-45 min",age:"8+",description:"Placement de tuiles tactique pour d\xE9corer les murs du palais royal."},{titre:"Les Aventuriers du Rail",categorie:"strategie",categorieLabel:"Strat\xE9gie",joueursMin:2,joueursMax:5,duree:"45-60 min",age:"8+",description:"Collection de cartes et construction de lignes ferroviaires."},{titre:"Pandemic",categorie:"cooperatif",categorieLabel:"Coop\xE9ratif",joueursMin:2,joueursMax:4,duree:"45 min",age:"8+",description:"\xC9quipe de sp\xE9cialistes luttant ensemble contre des \xE9pid\xE9mies."},{titre:"Codenames",categorie:"ambiance",categorieLabel:"Ambiance",joueursMin:4,joueursMax:8,duree:"15-20 min",age:"10+",description:"Jeu d'association d'id\xE9es en deux \xE9quipes autour d'une grille de mots."}],i=3,v=f,s=i,u=document.getElementById("games-grid"),l=document.getElementById("game-search"),g=document.getElementById("filter-category"),m=document.getElementById("filter-players"),d=document.getElementById("games-count"),r=document.getElementById("load-more-btn");function L(e,t){return t==="all"?!0:t==="2"?e.joueursMin<=2&&e.joueursMax>=2:t==="3-4"?e.joueursMin<=4&&e.joueursMax>=3:t==="5+"?e.joueursMax>=5:!0}function M(){let e=l.value.trim().toLowerCase(),t=g.value,n=m.value;return v.filter(a=>{let p=a.titre.toLowerCase().includes(e)||a.description.toLowerCase().includes(e),h=t==="all"||a.categorie===t;return p&&h&&L(a,n)})}function o(){let e=M(),t=e.slice(0,s);if(e.length===0){d.textContent="0 jeu affich\xE9",u.innerHTML='<div class="empty-state">Aucun jeu ne correspond \xE0 ces crit\xE8res.</div>',r.hidden=!0;return}d.textContent=`${t.length} affich\xE9${t.length>1?"s":""} sur ${e.length} jeu${e.length>1?"x":""}`,u.innerHTML=t.map(n=>`
      <article class="game-card">
        <div class="game-thumb">${n.titre}</div>
        <div class="game-body">
          <span class="game-tag">${n.categorieLabel}</span>
          <h2 class="game-title">${n.titre}</h2>
          <p class="game-desc">${n.description}</p>
          <div class="game-meta">
            <span>${n.joueursMin}-${n.joueursMax} joueurs</span>
            <span>${n.duree}</span>
            <span>${n.age}</span>
          </div>
        </div>
      </article>
    `).join(""),r.hidden=t.length>=e.length}function c(){s=i,o()}r.addEventListener("click",()=>{s+=i,o()});l.addEventListener("input",c);g.addEventListener("change",c);m.addEventListener("change",c);o();})();
//# sourceMappingURL=ludoth%C3%A8que.js.map

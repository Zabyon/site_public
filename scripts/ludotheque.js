(()=>{var y=[{titre:"Azul",categorie:"famille",categorieLabel:"Famille",joueursMin:2,joueursMax:4,duree:"30-45 min",age:"8+",description:"Placement de tuiles tactique pour d\xE9corer les murs du palais royal."},{titre:"Les Aventuriers du Rail",categorie:"strategie",categorieLabel:"Strat\xE9gie",joueursMin:2,joueursMax:5,duree:"45-60 min",age:"8+",description:"Collection de cartes et construction de lignes ferroviaires."},{titre:"Pandemic",categorie:"cooperatif",categorieLabel:"Coop\xE9ratif",joueursMin:2,joueursMax:4,duree:"45 min",age:"8+",description:"\xC9quipe de sp\xE9cialistes luttant ensemble contre des \xE9pid\xE9mies."},{titre:"Codenames",categorie:"ambiance",categorieLabel:"Ambiance",joueursMin:4,joueursMax:8,duree:"15-20 min",age:"10+",description:"Jeu d'association d'id\xE9es en deux \xE9quipes autour d'une grille de mots."}],a=3,d=y,s=a,u=document.getElementById("games-grid"),g=document.getElementById("game-search"),m=document.getElementById("filter-category"),p=document.getElementById("filter-players"),l=document.getElementById("games-count"),o=document.getElementById("load-more-btn");async function L(){try{let e=await fetch("../assets/listejeux.json",{cache:"no-store"});if(!e.ok)throw new Error("HTTP "+e.status);let t=await e.json();Array.isArray(t)&&t.length>0&&(d=t,s=a,i())}catch(e){console.warn("Repli sur JEUX_LOCAL :",e)}}function v(e,t){return t==="all"?!0:t==="2"?e.joueursMin<=2&&e.joueursMax>=2:t==="3-4"?e.joueursMin<=4&&e.joueursMax>=3:t==="5+"?e.joueursMax>=5:!0}function M(){let e=g.value.trim().toLowerCase(),t=m.value,n=p.value;return d.filter(r=>{let h=r.titre.toLowerCase().includes(e)||r.description.toLowerCase().includes(e),f=t==="all"||r.categorie===t;return h&&f&&v(r,n)})}function i(){let e=M(),t=e.slice(0,s);if(e.length===0){l.textContent="0 jeu affich\xE9",u.innerHTML='<div class="empty-state">Aucun jeu ne correspond \xE0 ces crit\xE8res.</div>',o.hidden=!0;return}l.textContent=`${t.length} affich\xE9${t.length>1?"s":""} sur ${e.length} jeu${e.length>1?"x":""}`,u.innerHTML=t.map(n=>`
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
    `).join(""),o.hidden=t.length>=e.length}function c(){s=a,i()}o.addEventListener("click",()=>{s+=a,i()});g.addEventListener("input",c);m.addEventListener("change",c);p.addEventListener("change",c);i();L();})();
//# sourceMappingURL=ludotheque.js.map

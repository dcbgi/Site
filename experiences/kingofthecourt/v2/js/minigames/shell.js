/* Shared minigame frame. How a job's game plays comes from your step on the ladder: step(job).game */
const COUNT=['no','one','two','three','four','five','six','seven','eight'],Count=n=>COUNT[n][0].toUpperCase()+COUNT[n].slice(1);
function mgShell(title,intro,go){openOv(`<h2>${title}</h2><p>${intro}</p><div class="row"><button class="pri" id="go">Begin</button></div>`);$('#go').onclick=go}

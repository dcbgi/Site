/* Shared minigame frame */
function mgShell(title,intro,go){openOv(`<h2>${title}</h2><p>${intro}</p><div class="row"><button class="pri" id="go">Begin</button></div>`);$('#go').onclick=go}

// Start compact: fold every lecture to its main topics and put each interactive tool behind a toggle.
(function(){
  document.querySelectorAll(".explorer").forEach(ex => {
    const name = (ex.querySelector(".ex-head strong, h3, strong") || {}).textContent || "Interactive tool";
    const d = document.createElement("details");
    d.className = "ex-fold";
    d.innerHTML = `<summary><span class="ex-tag">Interactive</span>${name.replace(/[<>&]/g,"")}</summary>`;
    ex.parentNode.insertBefore(d, ex);
    d.appendChild(ex);
  });
  const folds = () => document.querySelectorAll(".ex-fold");
  const col = document.getElementById("col"), exp = document.getElementById("exp");
  col.click();
  const c0 = col.onclick, e0 = exp.onclick;
  col.onclick = () => { c0(); folds().forEach(d => d.open = false); };
  exp.onclick = () => { e0(); folds().forEach(d => d.open = true); };
})();

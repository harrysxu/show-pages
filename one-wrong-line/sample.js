const options = document.querySelector("#options");
const promptLine = document.querySelector("#prompt");
const rule = document.querySelector("#rule");
const reply = document.querySelector("#reply");
let stage = 1;
options.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const index = Array.from(options.children).indexOf(button);
  if (stage === 1 && index !== 2) {
    reply.textContent = "That line can stand. Can two different guests both arrive first?";
    return;
  }
  if (stage === 1) {
    stage = 2;
    promptLine.textContent = "Which correction fits?";
    rule.textContent = "Keep the first two lines. Cora arrived immediately before Finn. Amos arrived first.";
    options.innerHTML = '<button type="button"><b>A</b>Nell arrived second.</button><button type="button"><b>B</b>Nell arrived fourth.</button>';
    reply.textContent = "Line 3 needs a correction.";
    options.firstElementChild.focus();
  } else if (stage === 2 && index === 0) {
    reply.textContent = "Cora needs that spot. Check where Finn arrived.";
  } else if (stage === 2) {
    stage = 3;
    promptLine.textContent = "Correction printed";
    rule.textContent = "Amos arrived first, Cora second, Finn third and Nell fourth.";
    options.innerHTML = '<button type="button">Play again</button>';
    reply.textContent = "With Finn third, Cora took second. Amos could not be fourth, so Nell took the last spot.";
    options.firstElementChild.focus();
  } else location.reload();
});

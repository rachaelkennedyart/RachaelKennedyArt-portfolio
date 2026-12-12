// Click an artwork to see it large; arrow keys or buttons move between works.
(function () {
  var dialog = document.getElementById("viewer");
  if (!dialog || !dialog.showModal) return; // older browsers just open the image
  var links = Array.prototype.slice.call(document.querySelectorAll(".zoom"));
  var img = dialog.querySelector("img");
  var caption = dialog.querySelector("figcaption");
  var current = 0;
  function show(i) {
    current = (i + links.length) % links.length;
    var link = links[current];
    img.src = link.href;
    img.alt = link.querySelector("img").alt;
    caption.innerHTML = link.parentNode.querySelector("figcaption").innerHTML;
  }
  links.forEach(function (link, i) {
    link.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      show(i);
      dialog.showModal();
    });
  });
  dialog.querySelector(".v-close").onclick = function () { dialog.close(); };
  dialog.querySelector(".v-prev").onclick = function () { show(current - 1); };
  dialog.querySelector(".v-next").onclick = function () { show(current + 1); };
  dialog.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
})();

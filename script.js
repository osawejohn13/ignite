const editor = document.getElementById("editor");
const htmlEditor = document.getElementById("htmlEditor");
const preview = document.getElementById("preview");
const toggleHtmlBtn = document.getElementById("toggleHtmlBtn");
const submitBtn = document.getElementById("submitBtn");

let htmlMode = false;

/* =========================
   TEXT FORMATTING
========================= */

document.querySelectorAll(".toolbar-btn").forEach(button => {

  button.addEventListener("click", () => {

    const command = button.dataset.command;
    const value = button.dataset.value || null;

    document.execCommand(command, false, value);

    editor.focus();

  });

});

/* =========================
   HTML VIEW TOGGLE
========================= */

toggleHtmlBtn.addEventListener("click", () => {

  if (!htmlMode) {

    htmlEditor.style.display = "block";
    editor.style.display = "none";

    htmlEditor.value = editor.innerHTML;

    toggleHtmlBtn.textContent = "Editor View";

    htmlMode = true;

  } else {

    editor.innerHTML = htmlEditor.value;

    htmlEditor.style.display = "none";
    editor.style.display = "block";

    toggleHtmlBtn.textContent = "HTML View";

    htmlMode = false;
  }

});

/* =========================
   PREVIEW MODE
========================= */

submitBtn.addEventListener("click", () => {

  if (htmlMode) {
    editor.innerHTML = htmlEditor.value;
  }

  preview.innerHTML = editor.innerHTML;

  editor.style.display = "none";
  htmlEditor.style.display = "none";
  preview.style.display = "block";

  document.querySelector(".editor-toolbar").style.display = "none";
  toggleHtmlBtn.style.display = "none";
  submitBtn.style.display = "none";

});
const button = document.getElementById("explore");

button.addEventListener("click", () => {
  document.getElementById("projects").scrollIntoView({
    behavior: "smooth",
  });
});
console.log("Portfolio Version 2.0");

export const aTagClick = () => {
  const aTag = document.querySelectorAll("[href='#']");
  for (let i = 0; i < aTag.length; i++) {
    const a = aTag[i];
    a.addEventListener("click", (e) => {
      e.preventDefault();
    });
  }
};

export const sticky = () => {
  const offset = window.scrollY;
  document.querySelectorAll("body").forEach((element) => {
    element.classList.toggle("scrolled", offset > 100);
  });
};

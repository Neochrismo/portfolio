/** Smoothly scrolls to the element with id `${anchor}-section`. */
export const scrollToSection = (anchor) => (event) => {
  const element = document.getElementById(`${anchor}-section`);
  if (element) {
    event?.preventDefault();
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

// Pop-up form functionality
const modal = document.getElementById("datasheetModal");
const datasheetBtn = document.querySelector(".tech-specs-datasheet-btn");
const closeModal = document.getElementById("closeModal");
const datasheetForm = document.querySelector(".datasheet-form");

// Quote modal functionality
const quoteModal = document.getElementById("quoteModal");
const quoteBtns = document.querySelectorAll(".button");
const closeQuoteModal = document.getElementById("closeQuoteModal");
const quoteForm = document.querySelector(".quote-form");

const imageCarousel = document.querySelector(".image-carousel");
const magnifierBox = document.querySelector(".magnifier-box");
const magnifierPreview = document.querySelector(".magnifier-preview");
const magnifierPreviewImg = magnifierPreview.querySelector("img");

const magnifierBoxSize = 100;
const magnifierPreviewSize = 300;
const img = imageCarousel.querySelector("img.carousel-img");

imageCarousel.addEventListener("mousemove", (e) => {
  const rect = imageCarousel.getBoundingClientRect();
  let x = e.clientX - rect.left;
  let y = e.clientY - rect.top;

  x = Math.max(
    magnifierBoxSize / 2,
    Math.min(x, img.offsetWidth - magnifierBoxSize / 2)
  );
  y = Math.max(
    magnifierBoxSize / 2,
    Math.min(y, img.offsetHeight - magnifierBoxSize / 2)
  );

  magnifierBox.style.left = `${x - magnifierBoxSize / 2}px`;
  magnifierBox.style.top = `${y - magnifierBoxSize / 2}px`;

  const zoomRatio = magnifierPreviewSize / magnifierBoxSize;

  const previewImgWidth = img.offsetWidth * zoomRatio;
  const previewImgHeight = img.offsetHeight * zoomRatio;

  magnifierPreviewImg.style.width = `${previewImgWidth}px`;
  magnifierPreviewImg.style.height = `${previewImgHeight}px`;

  const previewX = -(x * zoomRatio) + magnifierPreviewSize / 2;
  const previewY = -(y * zoomRatio) + magnifierPreviewSize / 2;

  magnifierPreviewImg.style.left = `${previewX}px`;
  magnifierPreviewImg.style.top = `${previewY}px`;
});

imageCarousel.addEventListener("mouseenter", () => {
  magnifierBox.style.display = "block";
  magnifierPreview.style.display = "block";
});

imageCarousel.addEventListener("mouseleave", () => {
  magnifierBox.style.display = "none";
  magnifierPreview.style.display = "none";
});
datasheetBtn.addEventListener("click", function (e) {
  e.preventDefault();
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
});
quoteBtns.forEach((btn) => {
  if (
    btn.textContent.includes("Request a Quote") ||
    btn.textContent.includes("Get Custom Quote")
  ) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      quoteModal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  }
});

function closeModalFunction() {
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

function closeQuoteModalFunction() {
  quoteModal.classList.remove("active");
  document.body.style.overflow = "";
}

closeModal.addEventListener("click", closeModalFunction);
closeQuoteModal.addEventListener("click", closeQuoteModalFunction);

modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    closeModalFunction();
  }
});

quoteModal.addEventListener("click", function (e) {
  if (e.target === quoteModal) {
    closeQuoteModalFunction();
  }
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    if (modal.classList.contains("active")) {
      closeModalFunction();
    }
    if (quoteModal.classList.contains("active")) {
      closeQuoteModalFunction();
    }
  }
});

// datasheetForm.addEventListener("submit", function (e) {
//   e.preventDefault();

//   const formData = new FormData(datasheetForm);
//   const data = Object.fromEntries(formData);

//   console.log("Datasheet form submitted:", data);
//   alert(
//     "Thank you! Your catalogue request has been submitted. We will email the entire catalogue to you shortly."
//   );

//   closeModalFunction();
//   datasheetForm.reset();
// });

// quoteForm.addEventListener("submit", function (e) {
//   e.preventDefault();

//   const formData = new FormData(quoteForm);
//   const data = Object.fromEntries(formData);
//   console.log("Quote form submitted:", data);

//   alert(
//     "Thank you! Your callback request has been submitted. We will contact you shortly."
//   );
//   closeQuoteModalFunction();
//   quoteForm.reset();
// });

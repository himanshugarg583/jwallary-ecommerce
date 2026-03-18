// here we have started the image slider
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;
const slider = document.getElementById("slider");

// Function to show the current slide with smooth transition
function showSlide(index) {
  currentSlide = index % totalSlides; // Ensures looping back to first slide
  slider.style.transition = "transform 0.5s ease-in-out";
  slider.style.transform = `translateX(${-currentSlide * 100}%)`;
}

// Function to move the slide by index
function moveSlide(direction) {
  showSlide((currentSlide + direction + totalSlides) % totalSlides);
}

// Auto change slide every 4 seconds
setInterval(() => {
  showSlide(currentSlide + 1);
}, 4000);

// Initial slide display
showSlide(currentSlide);




// here we are starting the slider for the
// round images

let currentIndex = 0;
const slides1 = document.querySelector(".gslides");
const totalSlides1 = document.querySelectorAll(".islide").length;
const slideWidth = document.querySelector(".islide").offsetWidth + 15; // Including gap

function moveSlide(step) {
  currentIndex += step;
  if (currentIndex >= totalSlides1) {
    currentIndex = 0;
  } else if (currentIndex < 0) {
    currentIndex = totalSlides1 - 1;
  }
  slides1.style.transform = `translateX(${-currentIndex * slideWidth}px)`;
}

// Here we are starting the New Arrivals Section

let currentIndex1 = 0;
const slides3 = document.querySelectorAll(".slide3");
const slider3 = document.querySelector(".slider3");
const slideWidth1 = slides3[0].offsetWidth + 15;

document.querySelector(".next-btn3").addEventListener("click", () => {
  if (currentIndex1 < slides3.length - 1) {
    currentIndex1++;
  } else {
    currentIndex1 = 0;
  }
  updateSlider3();
});

document.querySelector(".prev-btn3").addEventListener("click", () => {
  if (currentIndex1 > 0) {
    currentIndex1--;
  } else {
    currentIndex1 = slides3.length - 1;
  }
  updateSlider3();
});

function updateSlider3() {
  slider3.style.transform = `translateX(${-currentIndex1 * slideWidth1}px)`;
}

// Here we are starting the Necklace set

let currentIndex2 = 0;
const slides4 = document.querySelectorAll(".slide5");
const slider4 = document.querySelector(".slider4");
const slideWidth2 = slides4[0].offsetWidth + 15;
console.log(slides4, slider4);
document.querySelector(".next-btn4").addEventListener("click", () => {
  if (currentIndex2 < slides4.length - 1) {
    currentIndex2++;
  } else {
    currentIndex2 = 0;
  }
  updateSlider4();
});

document.querySelector(".prev-btn4").addEventListener("click", () => {
  if (currentIndex2 > 0) {
    currentIndex2--;
  } else {
    currentIndex2 = slides4.length - 1;
  }
  updateSlider4();
});

function updateSlider4() {
  slider4.style.transform = `translateX(${-currentIndex2 * slideWidth2}px)`;
}

// here have started the code for the video

document.addEventListener("DOMContentLoaded", function () {
  let video = document.getElementById("myVideo");

  // Restart video on end to ensure infinite loop
  video.addEventListener("ended", function () {
    video.play();
  });
});

// here we have give the code for the earrings section

let currentIndex3 = 0;
const slides5 = document.querySelectorAll(".slide5");
const slider5 = document.querySelector(".slider5");
const slideWidth3 = slides5[0].offsetWidth + 15; // Ensure this is the correct width calculation

document.querySelector(".next-btn5").addEventListener("click", () => {
  if (currentIndex3 < slides5.length - 1) {
    currentIndex3++;
  } else {
    currentIndex3 = 0;
  }
  updateSlider5();
});

document.querySelector(".prev-btn5").addEventListener("click", () => {
  if (currentIndex3 > 0) {
    currentIndex3--;
  } else {
    currentIndex3 = slides5.length - 1;
  }
  updateSlider5();
});

function updateSlider5() {
  slider5.style.transform = `translateX(${-currentIndex3 * slideWidth3}px)`; // Use slideWidth3 here
}

// here is we starting the section for the finger-rings
let currentIndex4 = 0;
const slides6 = document.querySelectorAll(".slide7"); // FIXED CLASS NAME
const slider6 = document.querySelector(".slider6");

// Ensure elements exist before running the code
if (slides6.length > 0 && slider6) {
  const slideWidth4 = slides6[0].offsetWidth + 15;

  document.querySelector(".next-btn6").addEventListener("click", () => {
    if (currentIndex4 < slides6.length - 1) {
      currentIndex4++;
    } else {
      currentIndex4 = 0;
    }
    updateSlider6();
  });

  document.querySelector(".prev-btn6").addEventListener("click", () => {
    if (currentIndex4 > 0) {
      currentIndex4--;
    } else {
      currentIndex4 = slides6.length - 1;
    }
    updateSlider6();
  });

  function updateSlider6() {
    slider6.style.transform = `translateX(${-currentIndex4 * slideWidth4}px)`;
    slider6.style.transition = "transform 0.5s ease-in-out"; // Smooth transition
  }
} else {
  console.error("Slider elements not found!");
}

// here are we starting the section for the chain-pendant section

let currentIndex5 = 0;
const slides7 = document.querySelectorAll(".slide7");
const slider7 = document.querySelector(".slider7");
const slideWidth5 = slides7[0].offsetWidth + 15;

document.querySelector(".next-btn7").addEventListener("click", () => {
  if (currentIndex5 < slides7.length - 1) {
    currentIndex5++;
  } else {
    currentIndex5 = 0;
  }
  updateSlider7();
});

document.querySelector(".prev-btn7").addEventListener("click", () => {
  if (currentIndex5 > 0) {
    currentIndex5--;
  } else {
    currentIndex5 = slides7.length - 1;
  }
  updateSlider7();
});

function updateSlider7() {
  slider7.style.transform = `translateX(${-currentIndex5 * slideWidth5}px)`;
}

// here we have started the code for the juda jewellery

let currentIndex6 = 0;
const slides8 = document.querySelectorAll(".slide8");
const slider8 = document.querySelector(".slider8");
const slideWidth6 = slides8[0].offsetWidth + 15;

document.querySelector(`.next-btn8`).addEventListener("click", () => {
  if (currentIndex6 < slides8.length - 1) {
    currentIndex6++;
  } else {
    currentIndex6 = 0;
  }
  updateSlider8();
});

document.querySelector(".prev-btn8").
  addEventListener("click", () => {
    if (currentIndex6 > 0) {
      currentIndex6--;
    } else {
      currentIndex6 = slides8.length - 1;
    }
    updateSlider8();
  });

function updateSlider8() {
  slider8.style.transform = `translateX(${-currentIndex6 * slideWidth6}px)`;
}

// here we starting the footer section

function subscribe() {
  let email = document.getElementById("email").value;
  if (email === "") {
    alert("Please enter your email address.");
  } else if (!validateEmail(email)) {
    alert("Please enter a valid email address.");
  } else {
    alert("Thank you for subscribing!");
  }
}

function validateEmail(email) {
  let re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}










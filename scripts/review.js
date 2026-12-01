let reviewCount = Number(localStorage.getItem("reviewCount"));

reviewCount = reviewCount + 1;

localStorage.setItem("reviewCount", reviewCount);

document.getElementById("reviewcount").textContent = reviewCount;

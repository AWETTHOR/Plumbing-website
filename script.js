// VARIABLES
const barElem = document.getElementById("barBtn");
function getWrapperContainer() {
    const wrapper = document.querySelector(".wrapper-list-container");

    if (barElem.classList.contains("fa-bars")) {
        barElem.classList.remove("fa-bars");
        barElem.classList.add("fa-xmark");
        wrapper.classList.add("active");
    } else {
        barElem.classList.remove("fa-xmark");
        barElem.classList.add("fa-bars");
        wrapper.classList.remove("active");
    }
};
barElem.addEventListener("click", getWrapperContainer);
// Beit Al Shawarma

console.log("Welcome To Beit Al Shawarma");

// تأثير بسيط عند تحميل الصفحة
window.addEventListener("load", () => {

    document.querySelector(".card").style.opacity = "0";
    document.querySelector(".card").style.transform = "translateY(40px)";

    setTimeout(() => {
        document.querySelector(".card").style.transition = "0.8s";
        document.querySelector(".card").style.opacity = "1";
        document.querySelector(".card").style.transform = "translateY(0)";
    }, 150);

});
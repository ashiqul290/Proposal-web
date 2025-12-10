let img1 = document.querySelector(".img1");
let img2 = document.querySelector(".img2");
let img3 = document.querySelector(".img3");
let img4 = document.querySelector(".img4");
let img5 = document.querySelector(".img5");
let img6 = document.querySelector(".img6");

let l = document.querySelector("p");
let btn1 = document.querySelector(".btn1");
let btn2 = document.querySelector(".btn2");
let clickCount = 0;
let mouseOver = 0

btn2.addEventListener("click", () => {
    clickCount++;
    mouseOver++
    if (clickCount === 1) {
        img2.style.visibility = "visible";
        l.innerText = "Your finger got slipped right? I know you  love me🥺😌";
        btn1.style.height = "60px";
        btn1.style.width = "200px";
        btn2.style.width = "70px";
    }

    else if (clickCount === 2) {
        img3.style.visibility = "visible";
        l.innerText = "Think again please..🥺😢";
        btn1.style.height = "70px";
        btn1.style.width = "250px";
        btn2.style.width = "50px";
    }

    else if (clickCount === 3) {
        img4.style.visibility = "visible";
        l.innerText = "Please pretty...😞🥺";
        btn1.style.height = "70px";
        btn1.style.width = "300px";
        btn2.style.width = "30px";
    }

    else if (clickCount === 4) {
        img1.style.visibility = "hidden";
        img2.style.visibility = "hidden";
        img3.style.visibility = "hidden";
        img4.style.visibility = "hidden";
        img5.style.visibility = "visible";
        l.innerText = "I'm Gonna cry now...😭💔  Say you Love me";
        btn1.style.height = "70px";
        btn1.style.width = "500px";
        btn2.style.position = "absolute";
        btn2.style.marginLeft = "800px";
        btn2.style.width = "100px";
    }
    else if (clickCount === 5) {
        btn2.style.marginLeft = "900px"
        btn2.style.marginTop = "-500px"
    }
    else if (clickCount === 6) {
        btn2.style.marginLeft = "-800px"
        btn2.style.marginTop = "-500px"
    }
    else if (clickCount === 7) {
        btn2.style.marginLeft = "-800px"
        btn2.style.marginTop = "0px"
    }
    else if (clickCount === 8) {
        btn2.style.visibility = "hidden"
    }
});
btn1.addEventListener("click", () => {
    l.innerText = "I knew it bby...😘😘🥰";
    img5.style.visibility = "hidden";
    img6.style.visibility = "visible";
    btn2.style.display = "none"
    btn1.style.height = "70px";
    btn1.style.width = "500px";
    btn1.innerHTML = '<a href="https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.instagram.com%2Fakashshoan%3Ffbclid%3DIwZXh0bgNhZW0CMTAAYnJpZBExajdnQ1JRdTRYMFdvMGhnSXNydGMGYXBwX2lkEDIyMjAzOTE3ODgyMDA4OTIAAR6qdTr-1VadZaUy1jp4NPacZD6-sTrBKM6_V-dpacv-7tzKw1AsZucxOvaqrQ_aem_4qCsFgIrffp90D1LJVr85w&h=AT0UQQU1UNeDF_fprHAQXOmbkPp1fqFIQqWXlMtrBQAHwqJTUzr7M2LybO00kStmHwyOMsCdXEJkdtD9kjXBOw9or8DPaShiVql2bBrFnQKYh75bYo_NlrkH1Jta-z1y-0xoEg"> Messege me </a>'
});


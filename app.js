const hero = document.querySelector(".hero");

if (window.innerWidth > 768) {
    document.addEventListener("mousemove", (e) => {
        let x = (window.innerWidth / 2 - e.pageX) / 40;
        let y = (window.innerHeight / 2 - e.pageY) / 40;

        hero.style.transform = `translate(${x}px, ${y}px)`;
    });
}
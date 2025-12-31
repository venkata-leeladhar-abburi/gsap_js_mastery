gsap.to(".card", 
{
    duration: 1,
    opacity: 1,
    scale: 0.4,
    ease: "bounce.out",

onComplete: () => {
        gsap.to(".card", {
            duration: 3,
            rotation: 360,
            ease: "power1.inOut",
            repeat: -1,
            yoyo: true,
            x : 100
        });
    }

}

)
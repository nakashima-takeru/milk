//ブレークポイント超えたら更新を挟む
const breakpoint = window.matchMedia("(max-width:769px)");
breakpoint.addEventListener("change", () => {
  window.location.reload();
});

const inView = document.querySelectorAll('.inview');
inView.forEach((el) => {
  ScrollTrigger.create({
    trigger: el,
    start: "top 60%",
    toggleClass: {
      targets: el,
      className: "is-show",
    },
    once: true, // 一度だけクラスを追加し、以降はトリガーしない
  });
});


if (window.matchMedia("(min-width:800px)").matches) {
  const tl = gsap.timeline({
    defaults: {
      ease: "power4.out"
    },
    scrollTrigger: {
      trigger: "#i-sec04",
      start: "top 70%", // ビューポートの60%に来た時にトリガー
      once: true,
      toggleActions: "play none play reverse", // 各フェーズでのアクション
    }
  });


  tl
    .from('.item01 .photo', {
      rotate: "-90deg",
      x: "100%",
      opacity: 0,
      y: "30%",
      duration: 0.4
    })
    .from('.item01 .back', {
      rotate: "-90deg",
      x: "100%",
      y: "20%",
      opacity: 0,
      duration: 0.3
    }, "-=0.15")
    .from('.item01 .comment', {
      rotate: "-45deg",
      x: "-70%",
      y: "30px",
      opacity: 0,
      duration: 0.3
    }, "<")
    .to('.item01 .txt', {
      className: "txt fadeIn02 is-show",
    }, "-=0.1")

    .from('.item02 .photo', {
      rotate: "90deg",
      x: "100%",
      opacity: 0,
      y: "30%",
      duration: 0.4
    }, "-=0.5")
    .from('.item02 .back', {
      rotate: "90deg",
      x: "100%",
      opacity: 0,
      y: "20%",
      duration: 0.3
    }, "-=0.15")
    .from('.item02 .comment', {
      rotate: "45deg",
      x: "70%",
      y: "30px",
      opacity: 0,
      duration: 0.3
    }, "<")
    .to('.item02 .txt', {
      className: "txt fadeIn02 is-show",
    }, "-=0.1")

    .from('.item03 .photo', {
      rotate: "-90deg",
      x: "100%",
      opacity: 0,
      y: "30%",
      duration: 0.4
    }, "-=0.5")
    .from('.item03 .back', {
      rotate: "-90deg",
      x: "100%",
      opacity: 0,
      y: "20%",
      duration: 0.3
    }, "-=0.15")
    .from('.item03 .comment', {
      rotate: "-45deg",
      x: "-70%",
      y: "30px",
      opacity: 0,
      duration: 0.3
    }, "<")
    .to('.item03 .txt', {
      className: "txt fadeIn02 is-show",
    }, "-=0.1")
    ;
}

if (window.matchMedia("(max-width:800px)").matches) {
  const rotate01 = gsap.timeline({
    defaults: {
      ease: "power4.out"
    },
    scrollTrigger: {
      trigger: ".item01 .rotate",
      start: "top 70%", // ビューポートの60%に来た時にトリガー
      toggleActions: "play none play reverse", // 各フェーズでのアクション
    }
  });

  const rotate02 = gsap.timeline({
    scrollTrigger: {
      trigger: ".item02 .rotate",
      start: "top 70%", // ビューポートの60%に来た時にトリガー
      toggleActions: "play none play reverse", // 各フェーズでのアクション
    }
  });

  const rotate03 = gsap.timeline({
    scrollTrigger: {
      trigger: ".item03 .rotate",
      start: "top 70%", // ビューポートの60%に来た時にトリガー
      toggleActions: "play none play reverse", // 各フェーズでのアクション
    }
  });

  rotate01
    .from('.item01 .photo', {
      rotate: "-90deg",
      x: "-100vw",
      y: "30%",
      duration: 0.4
    })
    .from('.item01 .back', {
      rotate: "-90deg",
      x: "-100vw",
      y: "20%",
      duration: 0.3
    }, "-=0.15")
    .from('.item01 .comment', {
      rotate: "-45deg",
      x: "-70%",
      y: "30px",
      opacity: 0,
      duration: 0.3
    }, "<")
    .to('.item01 .txt', {
      className: "txt fadeIn02 is-show",
    }, "-=0.1")
    ;

  rotate02
    .from('.item02 .photo', {
      rotate: "90deg",
      x: "100vw",
      y: "30%",
      duration: 0.4
    })
    .from('.item02 .back', {
      rotate: "90deg",
      x: "100vw",
      y: "20%",
      duration: 0.3
    }, "-=0.15")
    .from('.item02 .comment', {
      rotate: "45deg",
      x: "70%",
      y: "30px",
      opacity: 0,
      duration: 0.3
    }, "<")
    .to('.item02 .txt', {
      className: "txt fadeIn02 is-show",
    }, "-=0.1")
    ;

  rotate03
    .from('.item03 .photo', {
      rotate: "-90deg",
      x: "-100vw",
      y: "30%",
      duration: 0.4
    })
    .from('.item03 .back', {
      rotate: "-90deg",
      x: "-100vw",
      y: "20%",
      duration: 0.3
    }, "-=0.15")
    .from('.item03 .comment', {
      rotate: "-45deg",
      x: "-70%",
      y: "30px",
      opacity: 0,
      duration: 0.3
    }, "<")
    .to('.item03 .txt', {
      className: "txt fadeIn02 is-show",
    }, "-=0.1")
    ;
}



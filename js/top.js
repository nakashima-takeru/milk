function swiperSetup() {
	const swiperEl = document.querySelector(".recipe__swiper");
	if (!swiperEl) return;

	let swiper;

	const calcSpaceBetween = () => {
		if (window.innerWidth <= 767) {
			return window.innerWidth * 0.028;
		}
		return 20;
	};

	const initSwiper = () => {
		if (swiper) {
			swiper.destroy(true, true);
		}

		swiper = new Swiper(swiperEl, {
			loop: true,
			slidesPerView: 1.3,
			speed: 6000,
			allowTouchMove: false,
			centeredSlides: false,

			autoplay: {
				delay: 0,
				disableOnInteraction: false,
			},

			spaceBetween: calcSpaceBetween(),

			breakpoints: {
				768: {
					slidesPerView: 2.95,
					spaceBetween: 20,
				},
			},
		});
	};

	initSwiper();
	window.addEventListener("resize", initSwiper);
}

window.addEventListener("DOMContentLoaded", () => {
	swiperSetup();
});
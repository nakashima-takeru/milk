let scrollY = 0;

function handleHamburgerClick() {
	const body = document.body;
	const hamburger = document.getElementById('hamburger');

	const isOpen = body.classList.toggle('navOpen');

	if (isOpen) {
		scrollY = window.scrollY;
		body.style.top = `-${scrollY}px`;
		body.style.position = 'fixed';
		body.style.width = '100%';
	} else {
		body.style.position = '';
		body.style.top = '';
		body.style.width = '';
		window.scrollTo(0, scrollY);
	}

	hamburger.setAttribute('aria-expanded', isOpen);
}

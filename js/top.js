$(function(){

	var slider = '.slider';
	
	$(slider).slick({
		autoplay: true,
		dots: true,
		infinite: true,
		arrows: false,
		pauseOnHover: false,
		pauseOnDotsHover: false,
		autoplaySpeed: 4000
	});
	
	$(slider).on('afterChange', function(){
		// 自動再生が止まってしまうのを防ぐ
		$(slider).slick('slickPlay');
	});

});

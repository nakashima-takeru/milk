$(function() {

	var hamMenuTrigger = $('.header_nav._sp');

	// フラグ系
	var isSp = function() {return window.innerWidth <= 640;};
	var preSpFlg;
	var isOpen = false;
	var isAnimating = false;
	
	// スライド設定
	var slideSpeed = 400;
	
	hamMenuTrigger.on('click', function() {

		// ハンバーガーメニューはSPの時だけ
		if (!isSp()) return;
		if (isAnimating) return;
		
		if (isOpen) {
			// 閉じる
			toggleAnimateFlg();
			$(this).children('ul').slideUp(slideSpeed, function() {
				hamMenuTrigger.css({
					backgroundImage: hamMenuTrigger.css('background-image').replace('_close.png', '.png')
				});
				toggleAnimateFlg();
			});
			
		} else {
			// 開く
			toggleAnimateFlg();
			$(this).children('ul').slideDown(slideSpeed, function(){
				hamMenuTrigger.css({
					backgroundImage: hamMenuTrigger.css('background-image').replace('.png', '_close.png')
				});
				toggleAnimateFlg();
			});
		}
		toggleOpenFlg();
	});
	
	$(window).on('load resize orientationchange', function(e){
		if (preSpFlg != isSp()) {
			initHamMenu();
		}
		preSpFlg = isSp();
	});
	
	
	function toggleOpenFlg() {
		isOpen = !isOpen;
	}
	
	function toggleAnimateFlg() {
		isAnimating = !isAnimating;
	}
	
	function initHamMenu() {
		hamMenuTrigger.children('ul').hide();
		if ((hamMenuTrigger.css('background-image') != 'none') && (hamMenuTrigger.css('background-image') != undefined)) {
			hamMenuTrigger.css({
				backgroundImage: hamMenuTrigger.css('background-image').replace('_close.png', '.png')
			});
		}
		isOpen = false;
	}

});
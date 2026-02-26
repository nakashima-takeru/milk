// スクロール開始したらスクロールマークを消す
const scrollElement = document.getElementsByClassName("scroll-wrap");
window.addEventListener('load', function(){
for (var i = 0; i < scrollElement.length; i++) {
    scrollElement[i].addEventListener('touchmove', logTouch);
  }
});
function logTouch(event) {
  $('.scroll-hint-icon').css('opacity', '0');
}

//レシピモーダル
$(function() {
  $(document).ready(function(){
      $(".inline").colorbox({
        inline:true,
        width:1000,
        height:645,
        maxWidth:"90%",
        maxHeight:"85%"
      });
    
      $(".inline2").colorbox({
        inline:true,
        maxWidth:"90%",
        maxHeight:"90%"
      });
    
      $( '.inline' ).on( 'click', function() {
        $("#cboxContent").removeClass("bg_none");
      });
      $( '.inline2' ).on( 'click', function() {
        $("#cboxContent").addClass("bg_none");
      });
    
  });
});

//TOPに戻る
$(function() {
  var btn = $("#back-top");
  $(window).scroll(function() {
    if ($(this).scrollTop() > 300) {
      btn.stop().fadeIn(500);
      btn.addClass("scroll");
      scrollHeight = $(document).height();
      scrollPosition = $(window).height() + $(window).scrollTop();

      var windowWidth = $(window).width();
      var windowSm = 768;

      if (windowWidth < windowSm) {
        //スマホ時

        if ((scrollHeight - scrollPosition) / scrollHeight <= 0.01) {
          btn.addClass("fixed");
          btn.removeClass("scroll");
        } else {
          //それ以外のスクロールの位置の場合
          btn.addClass("scroll");
          btn.removeClass("fixed");
        }
      } else {
        //非スマホ時//

        if ((scrollHeight - scrollPosition) / scrollHeight <= 0.01) {
          //スクロールの位置が下部5%の範囲に来た場合
          btn.addClass("fixed");
          btn.removeClass("scroll");
        } else {
          //それ以外のスクロールの位置の場合
          btn.addClass("scroll");
          btn.removeClass("fixed");
        }
      }
    } else {
      btn.stop().fadeOut();
    }
  });
});

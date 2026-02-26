$(function(){

	function main() {

		$.ajax({
			url: './xml/recipe.xml',
			type: 'GET',
			dataType: 'xml',
			timeout: 30000,
			// キャッシュさせないために、リクエストにつけるHTTPヘッダーを指定
			headers: {
				'pragma': 'no-cache',
				'Cache-Control': 'no-cache',
				'If-Modified-Since': 'Thu, 01 Jun 1970 00:00:00 GMT'
			}
		}).then(
			function(data) {
				writeHtml(data);
				return false;
			},
			function(e, a) {
				return false;
			}
		);
	}
	
	//取得・整形したデータから該当するレシピ検索・取得
	function writeHtml(data) {
		if (!data) return;
		if (!$(data).children('root')) return;
		var $recipe = $(data).children('root').children('recipe');
		if (!$recipe.length) return;

		var recipe_num = 5;

		// レシピのデータを抽出
		var recipe_data_plus = [];
		var recipe_data_easy = [];
		$recipe.each(function(){
			// 表示フラグが1のデータだけを取得
			if ($(this).children('disp_flg').text() == 1){
				var top_disp_cat = $(this).children('top_disp_cat').text();
				if (top_disp_cat == 1){
					recipe_data_easy.push($(this));
				}else if (top_disp_cat == 2){
					recipe_data_plus.push($(this));
				}
			}
		});
		recipe_data_easy = recipe_data_easy.slice(0, recipe_num);
		recipe_data_plus = recipe_data_plus.slice(0, recipe_num);

		// 書き出す
		var recipe_data = [[], []];
		for (i=0; i<recipe_data_easy.length; i++){
			recipe_data[0].push([recipe_data_easy[i].children('image').text(), recipe_data_easy[i].children('recipe_url').text()]);
		}
		for (i=0; i<recipe_data_plus.length; i++){
			recipe_data[1].push([recipe_data_plus[i].children('image').text(), recipe_data_plus[i].children('recipe_url').text()]);
		}

		var template_main = '<a href="###URL###" target="_blank"><img src="###IMG###" alt=""></a>';
		var template_thumb = '<li class="thum_img"><img src="###IMG###" alt=""></li>';
		var main_txt, thumb_arr, thumb_txt;
		$('.view_box').each(function(i){
			if (recipe_data[i].length > 0){
				// メインビジュアル
				main_txt = '';
				main_txt = template_main.replace('###IMG###', recipe_data[i][0][0]).replace('###URL###', recipe_data[i][0][1]);
				$(this).find('.view_main').append(main_txt);
				// サムネイル
				thumb_txt = '';
				for (j=0; j<recipe_data[i].length; j++){
					thumb_txt += template_thumb.replace('###IMG###', recipe_data[i][j][0]);
				}
				$(this).find('.thum_cont').prepend(thumb_txt);
			}
		});

		// 画像切り替えイベント設定
		var thum_imgs = $('.thum_img > img');
		$(thum_imgs).on("click", function() {

			// キービジュアル関連の要素を取得
			var view_main = $(this).parents('.view_thum').siblings('.view_main');
			var view_main_link = $(view_main).children('a');
			var view_main_img = $(view_main).find('img');
			
			// キービジュアルの番号をチェック
			var view_num = $('.view_main').index(view_main);
			
			// サムネイル画像の番号をチェック
			var $li = $(this).parent();
			var thum_num = $li.parent().children().index($li);

			if (recipe_data[view_num][thum_num] != null) {
				// キービジュアルの画像を変更
				$(view_main_img).attr('src', recipe_data[view_num][thum_num][0]);
				// キービジュアルのリンク先を変更
				$(view_main_link).attr('href', recipe_data[view_num][thum_num][1]);
			}
			
			return false;
		});


	}

	main();
});

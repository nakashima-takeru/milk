$(function(){

	function main() {

		// パラメータ取得
		var query = location.search.substring(1);
		var param = getQueryArr(query);

		// パラメータチェック
		var default_flg = false;

		if ('top_disp_cat' in param && 'category' in param){
			default_flg = true;
		}
		if (!!param['top_disp_cat']){
			if (!/^[12]$/.test(param['top_disp_cat'])){
				default_flg = true;
			}
		}
		if (!!param['category']){
			if (!/^[0-4]$/.test(param['category'])){
				default_flg = true;
			}
		}

		// 初期化
		if (!param['top_disp_cat'] || default_flg){
			param['top_disp_cat'] = '';
		}
		if (!param['category'] || default_flg){
			param['category'] = '0';
		}

		// レシピ取得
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
			},
			// コンテキストとして引き渡すオブジェクト
			context: {
				param: param
			}
		}).then(
			function(data) {
				writeHtml(data, this.param);
				return false;
			},
			function(e, a) {
				return false;
			}
		);
	}
	
	//取得・整形したデータから該当するレシピ検索・取得
	function writeHtml(data, param) {
		if (!data) return;
		if (!$(data).children('root')) return;
		var $recipe = $(data).children('root').children('recipe');
		if (!$recipe.length) return;

		// 抽出条件を整理
		var name = '';

		if (param['top_disp_cat'] != ''){
			// 簡単／ひと手間
			name = 'top_disp_cat';
		}else{
			if (param['category'] != '0'){
				// カテゴリー別
				name = 'category';
			}else{
				// 全て
				name = '';
			}
		}
		// レシピのデータを抽出
		var recipe_data = [];
		$recipe.each(function(){
			// 表示フラグが1のデータだけを取得
			if ($(this).children('disp_flg').text() == '1'){
				if (name != ''){
					if (param[name] == $(this).children(name).text()){
						recipe_data.push($(this));
					}
				}else{
					recipe_data.push($(this));
				}
			}
		});

		// 書き出す
		// 一覧HTML・ページインデックス生成
		var template_ul = '<ul class="recipe_list clearfix">###LI###</ul>';
		var template_li = '<li class="recipe_box"><a href="###URL###" target="_blank"><img src="###THUMBNAIL###" alt="" width="183" height="183"></a><p class="name"><a href="###URL###" target="_blank">###NAME###</a></p><p class="txt">###COMMENT###</p></li>'

		var li_txt, list_txt, ul_txt;

		if (recipe_data.length > 0){

			list_txt = '';
			ul_txt = '';

			for (i=0; i<recipe_data.length; i++){
				// レシピ名とコメントはHTMLエスケープ
				li_txt = template_li;
				li_txt = li_txt.replace(/###URL###/g, recipe_data[i].children('recipe_url').text());
				li_txt = li_txt.replace('###THUMBNAIL###', recipe_data[i].children('thumbnail').text());
				li_txt = li_txt.replace('###NAME###', escapeHtml(recipe_data[i].children('recipe_name').text()));
				li_txt = li_txt.replace('###COMMENT###', escapeHtml(recipe_data[i].children('comment').text()));

				list_txt += li_txt;

				// 4件ごとにulで囲む
				if (i % 4 == 3 || i == recipe_data.length - 1){
					ul_txt += template_ul.replace('###LI###', list_txt);
					list_txt = '';
				}

			}

			$('.result_area').append(ul_txt);
		}

		// タイトルの出し分け
		var title_top_disp_cat = [
			'らくらくカンタン',
			'ひと手間プラス'
		];
		var title_class_top_disp_cat = [
			'kantan',
			'plus'
		];
		var title_category = [
			'すべてのレシピ',
			'野菜',
			'魚介・肉',
			'パン・麺・ごはん',
			'スイーツ'
		];
		var title_class_category = [
			'all',
			'vege',
			'fish',
			'grain',
			'sweets'
		];
		if (param['top_disp_cat'] != ''){
			// 簡単／ひと手間
			$('.result').text(title_top_disp_cat[param['top_disp_cat'] - 1]);
			$('.search_title_body').addClass(title_class_top_disp_cat[param['top_disp_cat'] - 1]);
		}else{
			// カテゴリー別／全て
			$('.result').text(title_category[param['category']]);
			$('.search_title_body').addClass(title_class_category[param['category']]);
		}

		// メニュー画像の出し分け(カテゴリー別／全て)
		var img_category = [
			'all',
			'vege',
			'fish',
			'grain',
			'sweets'
		];
		if (param['top_disp_cat'] == ''){
			var $menu_img = $('.search_area_inr').find('img[src*="search_btn_'+img_category[param['category']]+'"]');
			var menu_img_src;
			$menu_img.each(function(i){
				$(this).attr('src', $(this).attr('src').replace('_off', '_on'));
			});
		}
	}

	// パラメータ取得
	function getQueryArr(query) {
		var result = {};
		var parameters = query.split('&');
		for (var i = 0; i < parameters.length; i++) {
			// パラメータを分割
			var element = parameters[i].split('=');
			var paramName = decodeURIComponent(element[0]);
			var paramValue = decodeURIComponent(!!element[1] ? element[1] : '');
			// 同じパラメータが複数あればエラーとして空を返す
			if (paramName in result) {
				return [];
			}
			// パラメータ名をキーとして連想配列に追加する
			result[paramName] = paramValue;
		}
		return result;
	}

	// HTMLエスケープ
	function escapeHtml(string) {
		if (typeof string !== 'string') {
			return string;
		}
		return string.replace(/[&'`"<>]/g, function(match) {
			return {
				'&': '&amp;',
				"'": '&#x27;',
				'`': '&#x60;',
				'"': '&quot;',
				'<': '&lt;',
				'>': '&gt;',
			}[match]
		});
	}

	main();

});

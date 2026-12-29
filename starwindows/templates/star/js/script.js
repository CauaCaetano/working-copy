$(document).ready(function(){

	if($('.sidebar-images2')[0]) {
		$('.sidebar-images2 .img-wrap a').hover(function(){
			var src = $(this).attr('rel'),
				wrap = $(this).parent();

			wrap.append('<img src="' + src + '" alt="" class="img-zoom">');
		}, function(){
			var wrap = $(this).parent();

			wrap.find('.img-zoom').remove();
		});
	}

	function tabClick() {
		var li = $(this),
			index = li.index();

		if(li.hasClass('active')) return false;
		$('.tabs-head li').off('click');

		$('.tabs-head li').removeClass('active');
		li.addClass('active');

		$('.tabs-content li.active').fadeOut(function(){
			$(this).removeClass('active');

			$('.tabs-content li').eq(index).fadeIn(function(){
				$(this).addClass('active');

				$('.tabs-head li').on('click', tabClick);
			})
		})
	}
	$('.tabs-head li').on('click', tabClick);


	// Main Menu Responsive
	$('.header .menu-button').on('click', function(){

		$('.main-menu').slideToggle();

		return false;
	})

	enquire.register("screen and (min-width: 981px)", function() {
		$('.header .main-menu > li > a')
		.add('.header .main-menu > li > span').off('click');

		$('.header .main-menu > li').removeClass('highlight');
	});

	enquire.register("screen and (max-width: 980px)", function() {
		$('.header .main-menu > li .inner').hide();

		$('.header .main-menu > li > a')
		.add('.header .main-menu > li > span').on('click', function(){
			var self = $(this),
				inner = self.siblings('.inner');

			if(inner[0]) {
				inner.slideToggle();
				self.parent().toggleClass('highlight');

				return false;
			}
		})
	});
	// END Main Menu Responsive

	// Subcategory Page Responsive

	if($('.subcategory-content')[0]) {
		enquire.register("screen and (max-width: 1190px)", function() {
			$('.subcategory-content').after($('.right-sidebar'));

			$('.sidebar-images .img-wrap a').off('hover');
		});

		enquire.register("screen and (min-width: 1191px)", function() {
			$('.right-sidebar').after($('.subcategory-content'));

			/*$('.sidebar-images .img-wrap a').hover(function(){
				var src = $(this).attr('href'),
					wrap = $(this).parent();

				wrap.append('<img src="' + src + '" alt="" class="img-zoom">');
			}, function(){
				var wrap = $(this).parent();

				wrap.find('.img-zoom').remove();
			});*/
		});
	}

	// END Subcategory Page Responsive

	// Single Page Responsive

	if($('.single-content')[0]) {
		enquire.register("screen and (max-width: 1190px)", function() {
			$('.single-content').after($('.right-sidebar'));

			$('.sidebar-images .img-wrap a').off('hover');
		});

		enquire.register("screen and (min-width: 1191px)", function() {
			$('.right-sidebar').after($('.single-content'));

			/*$('.sidebar-images .img-wrap a').hover(function(){
				var src = $(this).attr('href'),
					wrap = $(this).parent();

				wrap.append('<img src="' + src + '" alt="" class="img-zoom">');
			}, function(){
				var wrap = $(this).parent();

				wrap.find('.img-zoom').remove();
			});*/
		});
	}

	// END Single Page Responsive

})

$(window).load(function(){

	if($('.little-slider')[0]) {
		$('.little-slider').flexslider({
			animation: "fade",
			animationLoop: true,
			itemWidth: 300,
			itemMargin: 0,
			prevText: '',
			nextText: '',
			controlNav: true
		});
	};
	
	// if($('.flexslider.head-slider')[0]) {
	// 	$('.flexslider.head-slider').flexslider({
	// 		animation: "fade",
	// 		animationLoop: true,
	// 		itemWidth: 1024,
	// 		itemMargin: 0,
	// 		prevText: '',
	// 		nextText: '',
	// 		controlNav: false, 
	// 		directionNav: true,
	// 		slideshowSpeed: 3000
	// 	});
	// };

	if($('.fancy-gallery')[0]) {
		$('.fancy-gallery').fancybox({padding:10});
	}

	if($('.category-slider')[0]) {
		var mySwiper = new Swiper ('.swiper-container.category-slider', {
			direction: 'vertical',
			loop: true,
			pagination: '.swiper-pagination',
			nextButton: '.swiper-button-next',
			prevButton: '.swiper-button-prev',
			paginationClickable: true,
			onInit: function(){
				$('.category-slider .swiper-slide img').each(function(){
					var img = $(this),
						src = img.attr('src'),
						li = img.parent();

					img.css('display', 'none');
					li.css('background-image', 'url("' + src + '")');
				});
			}
		})    
	}

	if($('.gallery-slider')[0]) {
		var gallerySwiper = new Swiper('.swiper-container.gallery-slider', {
			loop: true,
			nextButton: '.swiper-button-next',
			prevButton: '.swiper-button-prev',
			pagination: '.swiper-pagination',
			paginationClickable: true,
			preloadImages: false,
			lazyLoading: true,
			observer: true,
			onInit: function() {
				$('.swiper-container.gallery-slider').css({
					'visibility': 'visible',
					'display': 'none'
				});

				$('.swiper-container.gallery-slider img').each(function(){
					var img = $(this),
						src = img.attr('src'),
						li = img.parent();

					img.css('display', 'none');
					li.css('background-image', 'url("' + src + '")');
				});
			}
		});

		$('.big-gallery-button').on('click', function(){
			$('html, body').css({
		        'overflow': 'hidden'
		    });

			$('.swiper-container.gallery-slider').fadeIn();
		});

		$('.swiper-container.gallery-slider .slider-close-button').on('click', function(){
			$('.swiper-container.gallery-slider').fadeOut();
			$('html, body').css({
		        'overflow': 'visible'
		    });
		});

		$(document).on('keyup', function(e){
			var key = e.keyCode || e.charCode;

			if(key == 27) {
				$('.swiper-container.gallery-slider').fadeOut();

				$('html, body').css({
			        'overflow': 'visible'
			    });
			}
		});
	}

	// if($('img[data-zoom-image]')[0]) {
	// 	$('img[data-zoom-image]').elevateZoom({
	// 		zoomWindowWidth: 400,
 //        	zoomWindowHeight: 400,
 //        	zoomWindowFadeIn: true,
 //        	borderSize: 1,
 //        	borderColour: '#eddab9'
	// 	});
	// };

	// Image Zoom
	if($('img[data-zoom-image]')[0]) {
		
		enquire.register("screen and (max-width: 700px)", function() {
			$.removeData('elevateZoom');
			$('.zoomContainer').remove();
		});

		enquire.register("screen and (min-width: 701px)", function() {
			$('img[data-zoom-image]').elevateZoom({
				zoomWindowWidth: 400,
	        	zoomWindowHeight: 400,
	        	zoomWindowFadeIn: true,
	        	borderSize: 1,
	        	borderColour: '#eddab9'
			});
		});
	}

	// END Image Zoom

	if($('.main-intro')[0]) {
		var img = $('.main-intro img'),
			src = img.attr('src');

		img.css('display', 'none');
		$('.main-intro').css('background-image', 'url("' + src + '")');
	}
});
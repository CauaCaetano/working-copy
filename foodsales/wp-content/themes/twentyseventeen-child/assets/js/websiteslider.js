//Slider code start
	var slider = new MasterSlider();
	//slider.control('arrows',{ autohide:false});	
	slider.setup('masterslider' , {
width           : 1600,
				height          : 697,
				minHeight       : 0,
				space           : 0,
				start           : 1,
				keyboard        : false,
				layout          : "fullwidth",
				autoplay        : true,
				preload         : 0,
				heightLimit     : true,
				autoHeight      : false,
				smoothHeight    : false,
				endPause        : false,
				overPause       : false,
				fillMode        : "fill",
				hideLayers      : false,
				fullscreenMargin: 0,
				speed           : 20,
				dir             : "h",
				view            : "basic"
				/*width           : 1600,
				height          : 697,
				minHeight       : 0,
				space           : 0,
				start           : 1,
				grabCursor      : true,
				swipe           : true,
				mouse           : true,
				keyboard        : false,
				layout          : "fullwidth",
				wheel           : false,
				autoplay        : true,
				instantStartLayers:false,
				loop            : true,
				shuffle         : false,
				preload         : 0,
				heightLimit     : true,
				autoHeight      : false,
				smoothHeight    : true,
				endPause        : false,
				overPause       : false,
				fillMode        : "fill",
				centerControls  : true,
				startOnAppear   : false,
				layersMode      : "center",
				autofillTarget  : "",
				hideLayers      : false,
				fullscreenMargin: 0,
				speed           : 20,
				dir             : "h",
				view            : "basic"*/
		
		});
	// adds Arrows navigation control to the slider.
	//slider.control('arrows');
	MSScrollParallax.setup(slider,70,80,true);
	
	jQuery("#top-menu a").click(function() {
		var targetDiv = jQuery(this).attr('href');
		var targetDiv = targetDiv.substring(1, targetDiv. length);
		if(jQuery(".headerwrap").hasClass("stick")){
		jQuery('html, body').animate({scrollTop: jQuery(targetDiv).offset().top - 150}, 1000);
		}else{
		jQuery('html, body').animate({scrollTop: jQuery(targetDiv).offset().top - 150}, 1000);
		}
	});

	jQuery("#footerlinkc a").click(function() {
		var targetDiv = jQuery(this).attr('href');
		var targetDiv = targetDiv.substring(1, targetDiv. length);
		jQuery('html, body').animate({scrollTop: jQuery(targetDiv).offset().top - 220}, 1000);
	});	
	window.$ = jQuery.noConflict();	
//Slider code end

jQuery(document).ready(function() {
    //******************** sticky header *********************//
    var stickyNavTop = jQuery('.headerwrap').offset().top;
    var stickyNav = function() {
        var scrollTop = jQuery(window).scrollTop();
		if(scrollTop > $("#masterslider").innerHeight()){
		if (scrollTop > stickyNavTop) {			
            jQuery('.headerwrap').addClass('stick');
        } 
	}
		else {
            jQuery('.headerwrap').removeClass('stick');
        }
    };

    stickyNav();
    jQuery(window).scroll(function() {
        stickyNav();
    });
});

jQuery(".bottomarrow").click(function() {
	var targetDiv = jQuery(this).attr('href');
	jQuery('html, body').animate({scrollTop: jQuery(targetDiv).offset().top - 120}, 1000);

});
jQuery(".footerlink a").click(function() {
	var targetDiv = jQuery(this).attr('href');
	var targetDiv = targetDiv.substring(1, targetDiv. length);
	jQuery('html, body').animate({scrollTop: jQuery(targetDiv).offset().top - 200}, 1000);
});
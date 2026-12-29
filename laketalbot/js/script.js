var $j = jQuery.noConflict();
var ww = $j( window ).width();

$j(document).ready(function() {
	$j("#nav ul li a").each(function() {
		if ($j(this).next().length > 0) {
			$j(this).addClass("parent");
		};
	})
	
	$j('body').on("click",".toggleMenu",function(e) {
									
		e.preventDefault();
		$j(this).toggleClass("active");
		$j(this).next("ul").toggle();
	});
	adjustMenu();
})

$j(window).bind('resize orientationchange', function() {
	ww = $j( window ).width();
	adjustMenu();
});

var adjustMenu = function() {
	if (ww < 725) {
		$j(".toggleMenu").css("display", "inline-block");
		if (!$j(".toggleMenu").hasClass("active")) {
			$j("#nav ul").hide();
		} else {
			$j("#nav ul").show();
		}
		$j("#nav ul li").unbind('mouseenter mouseleave');
		$j("#nav ul li a.parent").unbind('click').bind('click', function(e) {
			// must be attached to anchor element to prevent bubbling
			e.preventDefault();
			$j(this).parent("li").toggleClass("hover");
		});
	} 
	else if (ww >= 725) {
		$j(".toggleMenu").css("display", "none");
		$j("#nav ul").show();
		$j("#nav ul li").removeClass("hover");
		$j("#nav ul li a").unbind('click');
		$j("#nav ul li").unbind('mouseenter mouseleave').bind('mouseenter mouseleave', function() {
		 	// must be attached to li so that mouseleave is not triggered when hover over submenu
		 	$j(this).toggleClass('hover');
		});
	}
}




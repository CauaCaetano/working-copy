var $j = jQuery.noConflict();

var BannerSlide=2000;
$j(document).ready(function() {
if($j(".contactAdbanner").length > 0)
	{			 
		$j('div.contactAdbanner').find('a').first().addClass('active');
		$j('div.contactAdbanner a').find('img').addClass('slider');	
		//$j('div.contactAdbanner').css({"margin":"15px"});
		$j('div.contactAdbanner a').click(function(e) {
		e.preventDefault();
		var Imglink=$j(this).attr('href');
			if(window.location.href.split("//",1) == "")
			{
				var linked= '//'+Imglink;
			}
			else
			{
					var linked=window.location.href.split("//",1)+'//'+Imglink;
			}
			window.open(linked);
		});

			setInterval('slideSwitch()',BannerSlide);
	}
});

function AnimateTime(BannerSlideTime)
{	
	if($j(".contactAdbanner").length > 0){
		if (BannerSlideTime > 0)
	{		
			window.BannerSlide = BannerSlideTime;
		}
		else
		{	
			window.BannerSlide = 2000;
		}
	}
}
		
function setBannerHHWW(BannerWidth,BannerHeight){
	if($j(".contactAdbanner").length > 0){
		var	Height=BannerHeight + "px";
		var	Width=BannerWidth + "px";
		if(BannerWidth != "" || BannerWidth != "" )
		{
			 $j('div.contactAdbanner a img').css({"width":Width,"height":Height});
			 $j('.contactAdbanner').css({"width":Width,"height":Height});
		}
		else
		{
			$j('div.contactAdbanner a img').css({"width":"800px","height":"300px"});
			$j('.contactAdbanner').css({"width":"800px","height":"300px"});
		}
	}
}

function slideSwitch() {
	var divCount=$j('div.contactAdbanner');
	//alert(divCount.length);
		for(var i=0;i<divCount.length;i++)
		{
			var active = $j(divCount[i]).find('a.active').fadeOut(800).removeClass('active').next('a');
			if (active.length === 0)
			{
				  active = $j(divCount[i]).find('a').first();
				 active.fadeIn("slow").addClass('active');	 
			}
			else{
				active.fadeIn("slow").addClass('active');
				}
		}
}


	
	
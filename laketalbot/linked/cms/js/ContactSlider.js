// JavaScript Document
var sliderInt = 1; 
var sliderNext = 2;
var SlideControlTime = 5000;
var SliderWidth = 500;
var SliderHeight = 300;
var SliderControl = true;
var count = 0;

var $j = jQuery.noConflict();
$j(document).ready(function(){
	if($j(".ContactSlider").length > 0)
	{	
		count = $j(".ContactSlider > img").size();
		var lenCount = $j(".ContactSlider").children("img").length;	
		for (i=1;i<=lenCount;i++)
		{
			var elemImg = $j(".ContactSlider").children("img").get(i-1);
			elemImg.setAttribute("id","contACTAutoSliderImage"+(i));
			
		}
		$j( ".ContactSlider" ).wrap( "<div id='ContactSliderContainer'></div>" );
		var container = document.getElementById("ContactSliderContainer");
		
		var sliderControl = document.createElement("div");
		sliderControl.setAttribute("id","slider_control");
		container.appendChild(sliderControl);
		
		var prevAnchor = document.createElement("a");
		prevAnchor.setAttribute("class","prev");
		prevAnchor.setAttribute("href","#");
		prevAnchor.setAttribute("onClick","prev();return false;");
		sliderControl.appendChild(prevAnchor);
		var prevText = document.createTextNode("Previous");
		prevAnchor.appendChild(prevText);
		
		var stopAnchor = document.createElement("a");
		stopAnchor.setAttribute("class","stop");
		stopAnchor.setAttribute("href","#");
		stopAnchor.setAttribute("onClick","pause();return false;");
		sliderControl.appendChild(stopAnchor);
		var stopText = document.createTextNode("Stop");
		stopAnchor.appendChild(stopText);
		
		var playAnchor = document.createElement("a");
		playAnchor.setAttribute("class","play");
		playAnchor.setAttribute("href","#");
		playAnchor.setAttribute("style","display:none;");
		playAnchor.setAttribute("onClick","play();return false;");
		sliderControl.appendChild(playAnchor);
		var playText = document.createTextNode("Play");
		playAnchor.appendChild(playText);
		
		var nextAnchor = document.createElement("a");
		nextAnchor.setAttribute("class","next");
		nextAnchor.setAttribute("href","#");
		nextAnchor.setAttribute("onClick","next();return false;");
		sliderControl.appendChild(nextAnchor);
		var nextText = document.createTextNode("Next");
		nextAnchor.appendChild(nextText);

	}
	$j(".ContactSlider > img#contACTAutoSliderImage1").fadeIn(500);
	setImgHHWW(SliderWidth,SliderHeight);
	startSlider(SlideControlTime);	
	ControlEnable(SliderControl);
	
});

function animateSlider(ContactSliderTime)
{
	if(ContactSliderTime > 0)
	{
		window.SlideControlTime = ContactSliderTime;
	}
	else
	{
		window.SlideControlTime = 5000;
	}
}

function startSlider(time){

	count = $j(".ContactSlider > img").size();
	loop = setInterval(function(){
		if(sliderNext > count)
		{
			sliderInt = 1;
			sliderNext = 1;
		}
		$j(".ContactSlider > img").fadeOut(500,"linear");
		$j(".ContactSlider > img#contACTAutoSliderImage"+sliderNext).fadeIn(1500,"linear");														
		
		sliderInt = sliderNext;
		sliderNext = sliderNext + 1;
		},time);
}
function ControlEnable(SliderControl){
	window.SliderControl = SliderControl;
		if(SliderControl != "False"){
	$j(".ContactSlider").mouseenter(function(){
		$j("#slider_control").slideDown(1000);
	});
	$j(".ContactSlider").mouseleave(function(){
		$j("#slider_control").slideUp(1000);
	});
	$j("#slider_control").mouseenter(function(){
		$j(this).stop();
	});
	$j("body").mouseenter(function(){
		$j("#slider_control").slideDown(1000);	
	});	
 }
}
	
function prev(){
	
	slideNew = sliderInt - 1;
	showSlider(slideNew);
}

function next(){
	slideNew = sliderInt + 1; 
	showSlider(slideNew);
}

function pause(){
	stopLoop();
	$j(".stop").css({"display":"none"});
	$j(".play").css({"display":"block"});
}
function play(){
	startSlider(SlideControlTime);
	$j(".stop").css({"display":"block"});
	$j(".play").css({"display":"none"});
}
function stopLoop(){
	window.clearInterval(loop);
}
function showSlider(id){
	stopLoop();
	if(id > count)
	{
		id = 1;	
	}
	else if (id < 1)
	{
		id = count;
	}
		$j(".ContactSlider > img").fadeOut(500,"linear");
		$j(".ContactSlider > img#contACTAutoSliderImage"+id).fadeIn(800,"linear");
		sliderInt = id;
		sliderNext = id + 1;
	startSlider(SlideControlTime);
}
function setImgHHWW(SliderWidth,SliderHeight)
{
	window.SliderWidth = SliderWidth;
	window.SliderHeight = SliderHeight;
	if($j(".ContactSlider").length > 0){
	var lenCount = $j(".ContactSlider").children("img").length;	
		if (SliderWidth > 0 || SliderHeight  > 0 )   
		{
			for (i=1;i<=lenCount;i++)
		{
			document.getElementById("contACTAutoSliderImage"+(i)).width = SliderWidth;
			document.getElementById("contACTAutoSliderImage"+(i)).height = SliderHeight;
		}		
	var container = document.getElementById("ContactSliderContainer");
		container.style.width= SliderWidth+"px";
		container.style.height= SliderHeight+"px";
		
		document.getElementsByClassName("ContactSlider")[0].style.width= SliderWidth+"px";
		document.getElementsByClassName("ContactSlider")[0].style.height= SliderHeight+"px";
		}
		else
		{
		var SliderWidth = document.getElementById("contACTAutoSliderImage1").width;
		var SliderHeight =document.getElementById("contACTAutoSliderImage1").height;
			
			for (i=1;i<=lenCount;i++)
		{
			document.getElementById("contACTAutoSliderImage"+(i)).width = SliderWidth;
			document.getElementById("contACTAutoSliderImage"+(i)).height = SliderHeight;
		}	
		var container = document.getElementById("ContactSliderContainer");
		container.style.width= SliderWidth+"px";
		container.style.height= SliderHeight+"px";
		
		document.getElementsByClassName("ContactSlider")[0].style.width= SliderWidth+"px";
		document.getElementsByClassName("ContactSlider")[0].style.height= SliderHeight+"px";
		
		}
	}
}

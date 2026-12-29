$(function(){
	 $('div.images').cycle({
	    fx: 'fade',
	    timeout: 0,
	    speed: 500,
	    sync: 0,
	    cleartypeNoBg: true,
	    cleartype: true,
	    pauseOnPagerHover: true,
	    pause: true,
	    prev:   '.prev', 
   	    next:   '.next', 
    	    after:   onAfter
	});
});

function onAfter(curr, next, opts) {
    var index = opts.currSlide;
    //$('.prev')[index == 0 ? 'hide' : 'show']();
   // $('.next')[index == opts.slideCount - 1 ? 'hide' : 'show']();
}

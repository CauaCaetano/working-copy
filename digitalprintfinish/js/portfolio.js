jQuery(document).ready(function($){
    
    /* Pretty photo */ 
    if(jQuery().prettyPhoto) {
        piPrettyphoto(); 
    }
    
    piPortfolioHover();
    
    function piPrettyphoto(){
        $("a[data-gal^='prettyPhoto']").prettyPhoto();
    }    
    	
    // get the action filter option item on page load
    var $filterType = $('#portfolio-filter li.active a').attr('class');

    // get and assign the holder element to the
    // $holder varible for use later
    var $holder = $('ul#filter-item');

    // clone all items within the pre-assigned $holder element
    var $data = $holder.clone(); 
    
    // portfolio single filter
    $('#portfolio-filter li a').click(function(e) {
        // reset the active class on all the buttons
        $('#portfolio-filter li').removeClass('active');

        // assign the class of the clicked filter option
        // element to our $filterType variable
        var $filterType = $(this).attr('class');
        // IE7 fix - Selectivizr brakes quicksand animation
        $filterType = $filterType.replace(/slvzr-hover|slvzr-focus/gi, '');
        $filterType = $filterType.replace(/^\s+|\s+/g, '');
        $(this).parent().addClass('active');
        if ($filterType == 'all') {            
            // assign all li items to the $filteredData var when
            // the 'All' filter option is clicked                       
            var $filteredData = $data.children('li');
        }
        else {            
            // find all li elements that have our required $filterType
            // values for the data-type element            
            var $filteredData = $data.find('li[data-alpha*=' + $filterType + ']');
        }

        // call quicksand and assign transition parameters
        $holder.quicksand($filteredData, {
            duration: 800,
            easing: 'swing'
        },function() {
            // reload other plugins
            piPrettyphoto();
            //Portfolio hover reload
            piPortfolioHover();
            // greyscale initiate
            initiateGreyscale();
        });
        return false;
    });
    
    function piPortfolioHover(){
        $('li .portfolio').hover(function(){
            $(this).find('.caption-hover').fadeIn(300);
        },
        function(){
            $(this).find('.caption-hover').fadeOut(300);
        }); 
    }    
    
    // fade in the grayscaled images to avoid visual jump
    $('.greyScale').hide().fadeIn(200);
      
});

// user window.load to ensure images have been loaded
$(window).load(function () {
    initiateGreyscale();   
});

function initiateGreyscale(){
    (jQuery)('.greyScale').greyScale({
        // call the plugin with non-defult fadeTime (default: 400ms)
        fadeTime: 300,
        reverse: false
    });
}

$(function($){
    /* ================ MAIN NAVIGATION ================ */
	
    function piMainmenu(){
        $(" #nav ul ").css({
            display: "none"
        }); // Opera Fix
        $(" #nav li").hover(function(){
            $(this).find('ul:first').css({
                visibility: "visible",
                display: "none"
            }).slideDown(250);
        },function(){
            $(this).find('ul:first').css({
                visibility: "hidden"
            });
        });
    }
    
    function piSelectMenu(){
        $('#nav-responsive').on('change', function() {
            window.location = $(this).val();
        }); 
    }
    
    /* ================ SEARCH BUTTON ================ */
    
    $('#header').on('click', '#search', function(e){
        e.preventDefault();

    $(this).find('#search-bkg').fadeIn().focus();
    });
    
    $('#search-bkg').focusout(function(e){
        $(e.target).fadeOut();
    });
	
    /* ================ CONTENT TABS ================ */
    
    (function() {
        $('.tabs').each(function(){
            var $tabLis = $(this).find('li');            
            var $tabContent = $(this).next('.tab-content-wrap').find('.tab-content');
            
            $tabContent.hide();
            $tabLis.first().addClass('active').show();
            $tabContent.first().show();
        });
        

        $('.tabs').on('click', 'li', function(e) {
            var $this = $(this);
            var parentUL = $this.parent();
            var tabContent = parentUL.next('.tab-content-wrap');

            parentUL.children().removeClass('active');
            $this.addClass('active');
                
            tabContent.find('.tab-content').hide();
            var showById = $( $this.find('a').attr('href') );
            tabContent.find(showById).fadeIn();            

            e.preventDefault();
        });                  
    })();
    
    /* ================ ACCORDION ================ */
    
    $('.accordion').on('click', '.title', function(event) {
        event.preventDefault();
        $(this).closest('.accordion').find('.active').next().slideUp('normal');
        $(this).closest('.accordion').find('.title').removeClass("active");        
        if($(this).next().is(':hidden') == true) {
            $(this).next().slideDown('normal');
            $(this).addClass("active");
        }
    });
    $('.accordion .content').hide();
    $('.accordion .active').next().slideDown('normal');


    $(document).ready(function(){					
        piMainmenu();
        piSelectMenu();
        getPageWidth();

         /* ================ FLICKR FEED ================ */
            $('.flickr-feed').socialstream({
                socialnetwork: 'flickr',
                limit: 9,
                username: 'Mrky1'
            })
        
        /* ================ INSTAGRAM FEED ================ */
            $('.instagram-feed').socialstream({
                socialnetwork: 'instagram',
                limit: 6,
                username: 'pixel_industry'
            })
        
        /* ================ PLACEHOLDER PLUGIN ================ */
        $('input[placeholder], textarea[placeholder]').placeholder();
    });
});

function getPageWidth(){
    var documentWidth = $(window).width();
    if(documentWidth > 320 && documentWidth < 479){
        $("#portfolio-carousel").trigger("configuration", ["scroll", 1]);
        $("#client-carousel").trigger("configuration", ["scroll", 1]);

    }else if(documentWidth > 480 && documentWidth < 767){
        $("#portfolio-carousel").trigger("configuration", ["scroll", 2]);
        $("#client-carousel").trigger("configuration", ["scroll", 2]);
                    
    }else if(documentWidth > 768 && documentWidth < 959){
        $("#portfolio-carousel").trigger("configuration", ["scroll", 3]);
        $("#client-carousel").trigger("configuration", ["scroll", 4]);
                    
    }else if(documentWidth > 960){
        $("#portfolio-carousel").trigger("configuration", ["scroll", 3]);
        $("#client-carousel").trigger("configuration", ["scroll", 5]);
    }       
}



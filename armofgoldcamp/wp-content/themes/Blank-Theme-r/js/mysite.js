jQuery(document).ready(function($) {	
	
//Optional Auto Complete Field ID...Eg:header search	
	$('#searchwidget').autoComplete({
		source: function(name, response) {
			$.ajax({
				type: 'POST',
				dataType: 'json',
				url: templateUrl,
				data: 'action=get_listing_names&name='+name,
				success: function(data) {
					response(data);
				}
			});
		}
	});


//Sidebar Auto Complete
	$('#searchwidgetsidebar').autoComplete({
		source: function(name, response) {
			$.ajax({
				type: 'POST',
				dataType: 'json',
				url: templateUrl,
				data: 'action=get_listing_names&name='+name,
				success: function(data) {
					response(data);
				}
			});
		}
	});

//Sidebar Auto Complete
	$('#searchformoverlay').autoComplete({
		source: function(name, response) {
			$.ajax({
				type: 'POST',
				dataType: 'json',
				url: templateUrl,
				data: 'action=get_listing_names&name='+name,
				success: function(data) {
					response(data);
				}
			});
		}
	});






//BACK TO TOP - throttled with requestAnimationFrame for performance
var backToTopTicking = false;
$(window).scroll(function () {
    if (!backToTopTicking) {
        window.requestAnimationFrame(function() {
            if ($(window).scrollTop() > 50) {
                $('#back-to-top').fadeIn();
            } else {
                $('#back-to-top').fadeOut();
            }
            backToTopTicking = false;
        });
        backToTopTicking = true;
    }
});
             
      
// That Guy
var currentHeight = 0;
if ( $(window).width() > 991) { 
$(window).load(function() {
    currentHeight = $('#mainbodystretch').outerHeight();
   // console.log("set current height on load = " + currentHeight)
$("#thesidebar").css({ height: currentHeight });
   });

	jQuery( 'table#wp-calendar' ).addClass( 'table table-striped');

};


});
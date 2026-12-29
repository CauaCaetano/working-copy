jQuery(function () {
    jQuery('a[href="#blank-theme-r-search"]').on('click', function(event) {
        event.preventDefault();
        jQuery('#blank-theme-r-search').addClass('open');
        jQuery('#blank-theme-r-search > form > input[type="text"]').focus();
    });

    jQuery('#blank-theme-r-search, #blank-theme-r-search button.close').on('click keyup', function(event) {
        if (event.target == this || event.target.className == 'close' || event.keyCode == 27) {
            jQuery(this).removeClass('open');
        }
    });


});
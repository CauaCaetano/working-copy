var slider = new MasterSlider();
slider.setup('masterslider', {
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
   /* width: 1600,
    height:767,
    minHeight: 0,
    space: 0,
    start: 1,
    grabCursor: true,
    swipe: true,
    mouse: true,
    keyboard: false,
    layout: "fullwidth",
    wheel: false,
    autoplay: true,
    instantStartLayers: false,
    loop: true,
    shuffle: false,
    preload: 0,
    heightLimit: true,
    autoHeight: false,
    smoothHeight: false,
    endPause: false,
    overPause: false,
    fillMode: "fill",
    centerControls: true,
    startOnAppear: false,
    layersMode: "center",
    autofillTarget: "",
    hideLayers: false,
    fullscreenMargin: 0,
    speed: 20,
    dir: "h",
    view: "basic"*/
});
MSScrollParallax.setup(slider, 70, 80, true);
jQuery("#top-menu a").click(function() {
    var targetDiv = jQuery(this).attr('href');
    var targetDiv = targetDiv.substring(1, targetDiv.length);
    if (jQuery(".headerwrap").hasClass("stick")) {
        jQuery('html, body').animate({
            scrollTop: jQuery(targetDiv).offset().top - 150
        }, 1000);
    } else {
        jQuery('html, body').animate({
            scrollTop: jQuery(targetDiv).offset().top - 150
        }, 1000);
    }
});
jQuery("#footerlinkc a").click(function() {
    var targetDiv = jQuery(this).attr('href');
    var targetDiv = targetDiv.substring(1, targetDiv.length);
    jQuery('html, body').animate({
        scrollTop: jQuery(targetDiv).offset().top - 220
    }, 1000);
});
window.$ = jQuery.noConflict();
google.maps.event.addDomListener(window, 'load', init);

function init() {
    var mapOptions = {
        zoom: 17,
        scrollwheel: false,
        mapTypeControl: false,
        center: new google.maps.LatLng(53.376397, -6.3080399),
        styles: [{
            "featureType": "administrative.country",
            "elementType": "geometry.fill",
            "stylers": [{
                "saturation": "0"
            }]
        }, {
            "featureType": "administrative.province",
            "elementType": "geometry.fill",
            "stylers": [{
                "saturation": "0"
            }]
        }, {
            "featureType": "administrative.locality",
            "elementType": "geometry.fill",
            "stylers": [{
                "saturation": "0"
            }]
        }, {
            "featureType": "administrative.neighborhood",
            "elementType": "geometry.fill",
            "stylers": [{
                "saturation": "0"
            }]
        }, {
            "featureType": "administrative.land_parcel",
            "elementType": "geometry.fill",
            "stylers": [{
                "saturation": "0"
            }]
        }, {
            "featureType": "landscape",
            "elementType": "all",
            "stylers": [{
                "hue": "#FFA800"
            }, {
                "gamma": 1
            }]
        }, {
            "featureType": "landscape.man_made",
            "elementType": "geometry.fill",
            "stylers": [{
                "saturation": "0"
            }]
        }, {
            "featureType": "landscape.natural.landcover",
            "elementType": "geometry.fill",
            "stylers": [{
                "saturation": "0"
            }]
        }, {
            "featureType": "landscape.natural.terrain",
            "elementType": "geometry.fill",
            "stylers": [{
                "saturation": "0"
            }]
        }, {
            "featureType": "poi",
            "elementType": "all",
            "stylers": [{
                "hue": "#679714"
            }, {
                "saturation": 33.4
            }, {
                "lightness": -25.4
            }, {
                "gamma": 1
            }]
        }, {
            "featureType": "poi.attraction",
            "elementType": "geometry.fill",
            "stylers": [{
                "hue": "#ff0000"
            }, {
                "saturation": "0"
            }]
        }, {
            "featureType": "poi.business",
            "elementType": "geometry.fill",
            "stylers": [{
                "saturation": "-21"
            }, {
                "lightness": "49"
            }]
        }, {
            "featureType": "poi.government",
            "elementType": "geometry.fill",
            "stylers": [{
                "saturation": "0"
            }]
        }, {
            "featureType": "poi.medical",
            "elementType": "geometry.fill",
            "stylers": [{
                "lightness": "0"
            }, {
                "saturation": "0"
            }]
        }, {
            "featureType": "poi.park",
            "elementType": "geometry.fill",
            "stylers": [{
                "saturation": "-26"
            }, {
                "lightness": "50"
            }]
        }, {
            "featureType": "poi.place_of_worship",
            "elementType": "geometry.fill",
            "stylers": [{
                "saturation": "0"
            }]
        }, {
            "featureType": "poi.school",
            "elementType": "geometry.fill",
            "stylers": [{
                "saturation": "0"
            }]
        }, {
            "featureType": "poi.sports_complex",
            "elementType": "geometry.fill",
            "stylers": [{
                "saturation": "0"
            }]
        }, {
            "featureType": "road.highway",
            "elementType": "all",
            "stylers": [{
                "hue": "#53FF00"
            }, {
                "saturation": -73
            }, {
                "lightness": 40
            }, {
                "gamma": 1
            }]
        }, {
            "featureType": "road.arterial",
            "elementType": "all",
            "stylers": [{
                "hue": "#FBFF00"
            }, {
                "gamma": 1
            }]
        }, {
            "featureType": "road.local",
            "elementType": "all",
            "stylers": [{
                "hue": "#00FFFD"
            }, {
                "lightness": 30
            }, {
                "gamma": 1
            }]
        }, {
            "featureType": "water",
            "elementType": "all",
            "stylers": [{
                "hue": "#00BFFF"
            }, {
                "saturation": 6
            }, {
                "lightness": 8
            }, {
                "gamma": 1
            }]
        }, {
            "featureType": "water",
            "elementType": "geometry.fill",
            "stylers": [{
                "lightness": "-29"
            }, {
                "saturation": "-35"
            }, {
                "gamma": "2.07"
            }]
        }]
    };
    var mapElement = document.getElementById('googleMap1');
    var map = new google.maps.Map(mapElement, mapOptions);
    var contentString = '';
    var infowindow = new google.maps.InfoWindow({
        content: contentString
    });
    var image = {
        url: mapmarkerimage,
    };
    var marker = new google.maps.Marker({
        position: new google.maps.LatLng(53.376397, -6.3080399),
        map: map,
        icon: image,
        animation: google.maps.Animation.DROP,
    });

    function toggleBounce() {
        if (marker.getAnimation() != null) {
            marker.setAnimation(null);
        } else {
            marker.setAnimation(google.maps.Animation.BOUNCE);
        }
    }
    google.maps.event.addDomListener(window, "resize", function() {
        var center = map.getCenter();
        google.maps.event.trigger(map, "resize");
        map.setCenter(center);
    });
}
jQuery(document).ready(function() {
    var stickyNavTop = jQuery('.headerwrap').offset().top;
    var stickyNav = function() {
        var scrollTop = jQuery(window).scrollTop();
        if (scrollTop > $("#masterslider").innerHeight()) {
            if (scrollTop > stickyNavTop) {
                jQuery('.headerwrap').addClass('stick');
            }
        } else {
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
    jQuery('html, body').animate({
        scrollTop: jQuery(targetDiv).offset().top - 120
    }, 1000);
});
jQuery(".footerlink a").click(function() {
    var targetDiv = jQuery(this).attr('href');
    var targetDiv = targetDiv.substring(1, targetDiv.length);
    jQuery('html, body').animate({
        scrollTop: jQuery(targetDiv).offset().top - 200
    }, 1000);
});
function getElementsByClassName(c,el){
    if(typeof el=='string'){el=document.getElementById(el);}
    if(!el){el=document;}
    if(el.getElementsByClassName){return el.getElementsByClassName(c);}
    var arr=[],
        allEls=el.getElementsByTagName('*');
    for(var i=0;i<allEls.length;i++){
        if(allEls[i].className.split(' ').indexOf(c)>-1){arr.push(allEls[i])}
    }
    return arr;
}

function navbar ( ) {
    var els = document.querySelectorAll( 'nav ul li > a:not(:only-child)' );

    for ( var i = 0; i < els.length; i++ ) {
        els[i].addEventListener( 'click' , function (event) {
            if ( event.target.classList.contains( 'selected' ) ) {
                event.target.classList.remove('selected');
            }
            else {
                var navLinks = document.querySelectorAll('.main-navigation a');

                for ( var j = 0; j < navLinks.length; j++ ) {
                    navLinks[j].classList.remove('selected');
                }

                var siblingDropdown = event.target.nextElementSibling;

                if (siblingDropdown.style.display === "none" || siblingDropdown.style.display === "" )
                    siblingDropdown.style.display = "block";
                else
                    siblingDropdown.style.display = "none";

                event.target.classList.add('selected');

                var allDropdowns = document.querySelectorAll('.nav-dropdown');

                for (var j = 0; j < allDropdowns.length; j++) {
                    if (allDropdowns[j] !== siblingDropdown) {
                        allDropdowns[j].style.display = "none";
                    }
                }

                event.stopPropagation();
            }
        });
    }

    document.querySelector('html body').addEventListener('click', function ( event ) {
       var allDropdowns = document.querySelectorAll('.nav-dropdown');
       for (var i = 0; i < allDropdowns.length; i++) {
           allDropdowns[i].style.display = "none";
           allDropdowns[i].previousElementSibling.classList.remove('selected');
       }
    });

    var navToggle = document.getElementById('nav-mobile-toggle');
    navToggle.addEventListener('click', function(event) {
        var mainNav = document.querySelector('.main-navigation')
        if (mainNav.style.display === "none")
            mainNav.style.display = "block";
        else
            mainNav.style.display = "none";
    });
}

function sliderLazyLoading() {
    var sliders = document.getElementsByClassName('slider-container');

    for (var i = 0; i < sliders.length; i++) {
        var panes = getElementsByClassName('slider-pane', sliders[i]);
        for (var p = 0; p < panes.length; p++) {
            var pane = panes[p];
            console.log(pane);
            if (!pane.dataset.image)
                return;

            var full_image_url = pane.dataset.image;
            var full_Image = new Image();
            full_Image.src = full_image_url;
            full_Image.customData = { "pane": pane, "fullurl" : full_image_url};

            full_Image.onload = function (event) {
                console.log('load');
                console.log(this.customData);
               this.customData.pane.style.backgroundImage = "url(" + this.customData.fullurl + ")";
            };
        }
    }
}

window.onload = function (event) {
    navbar();
    sliderLazyLoading();
};
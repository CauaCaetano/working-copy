$(function () {
    $(".avoid-space").keypress(function (event) {
        var spaceCode = event ? event.which : window.event.keyCode;
        if (spaceCode == 32) return false;
    });
    $(".alpha-valid").keypress(function (evt) {
        var keyCode = (evt.which) ? evt.which : evt.keyCode
        if ((keyCode < 65 || keyCode > 90) && (keyCode < 97 || keyCode > 123) && keyCode != 32)
            return false;
        return true;
    });    
})
function isEmail(email) {
    var regex = /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    return regex.test(email);
}
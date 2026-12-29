/**
 * Blank Theme Elements - JavaScript
 */
jQuery(document).ready(function($) {

    // Stats Counter Animation using Intersection Observer
    var statsObserved = [];

    function animateCounter($element) {
        var $value = $element.find('.bt-stats-value');
        if ($value.length === 0) return;

        var target = parseInt($value.data('target'), 10) || 0;
        var duration = parseInt($value.data('duration'), 10) || 2000;
        var startTime = null;
        var startValue = 0;

        function easeOutQuad(t) {
            return t * (2 - t);
        }

        function updateCounter(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            var easedProgress = easeOutQuad(progress);
            var currentValue = Math.floor(startValue + (target - startValue) * easedProgress);

            $value.text(currentValue);

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                $value.text(target);
            }
        }

        requestAnimationFrame(updateCounter);
    }

    // Use Intersection Observer for stats counters
    if ('IntersectionObserver' in window) {
        var statsObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var id = entry.target.id;
                    if (statsObserved.indexOf(id) === -1) {
                        statsObserved.push(id);
                        animateCounter($(entry.target));
                    }
                }
            });
        }, { threshold: 0.5 });

        $('.bt-stats').each(function() {
            statsObserver.observe(this);
        });
    } else {
        // Fallback for older browsers - animate immediately
        $('.bt-stats').each(function() {
            animateCounter($(this));
        });
    }

});

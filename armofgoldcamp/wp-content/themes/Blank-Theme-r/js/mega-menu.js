/**
 * Mega Menu Frontend JavaScript
 * Handles mobile toggle, hover intent, and accessibility enhancements
 */
(function($) {
    'use strict';

    var MegaMenu = {

        settings: {
            breakpoint: 991,
            hoverDelay: 100,
            animationDuration: 300
        },

        init: function() {
            // Merge with localized settings
            if (typeof btMegaMenu !== 'undefined') {
                $.extend(this.settings, btMegaMenu);
            }

            this.bindEvents();
            this.setupAccessibility();
        },

        bindEvents: function() {
            var self = this;

            // Click handler - mobile toggle / desktop pin
            $(document).on('click', '.has-mega-menu > a', function(e) {
                if (self.isMobile()) {
                    e.preventDefault();
                    e.stopPropagation();
                    self.toggleMobile($(this).parent());
                } else {
                    e.preventDefault();
                    var $item = $(this).parent();

                    if ($item.hasClass('mega-menu-pinned')) {
                        // Unpin
                        $item.removeClass('mega-menu-pinned mega-menu-active');
                        self.updateAria($item, false);
                    } else {
                        // Unpin any other pinned menu
                        $('.has-mega-menu.mega-menu-pinned').not($item).each(function() {
                            $(this).removeClass('mega-menu-pinned mega-menu-active');
                            self.updateAria($(this), false);
                        });

                        // Pin this one
                        self.positionPanel($item);
                        $item.addClass('mega-menu-pinned mega-menu-active');
                        self.updateAria($item, true);
                    }
                }
            });

            // Desktop hover intent (prevent accidental triggers)
            $(document).on('mouseenter', '.has-mega-menu', function() {
                if (!self.isMobile()) {
                    var $item = $(this);
                    clearTimeout($item.data('hoverTimer'));

                    // Unpin other items when hovering a new one
                    $('.has-mega-menu.mega-menu-pinned').not($item).each(function() {
                        $(this).removeClass('mega-menu-pinned mega-menu-active');
                        self.updateAria($(this), false);
                    });

                    // Position now, not after the delay: CSS :hover already shows the
                    // panel, so waiting meant it appeared in the wrong place and jumped.
                    self.positionPanel($item);

                    var timer = setTimeout(function() {
                        self.positionPanel($item);
                        $item.addClass('mega-menu-active');
                        self.updateAria($item, true);
                    }, self.settings.hoverDelay);

                    $item.data('hoverTimer', timer);
                }
            });

            $(document).on('mouseleave', '.has-mega-menu', function() {
                if (!self.isMobile()) {
                    var $item = $(this);
                    clearTimeout($item.data('hoverTimer'));

                    // Don't close if pinned via click
                    if ($item.hasClass('mega-menu-pinned')) return;

                    // Blur focused link to prevent CSS :focus rule from keeping
                    // panel visible with pointer-events:none (ghost panel bug)
                    $item.find('> a:focus').blur();

                    $item.removeClass('mega-menu-active');
                    self.updateAria($item, false);
                }
            });

            // Close on escape key
            $(document).on('keydown', function(e) {
                if (e.key === 'Escape' || e.keyCode === 27) {
                    self.closeAll();
                }
            });

            // Close on click outside
            $(document).on('click', function(e) {
                if (!$(e.target).closest('.has-mega-menu').length) {
                    self.closeAll();
                }
            });

            // Handle window resize
            var resizeTimer;
            $(window).on('resize', function() {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(function() {
                    self.handleResize();
                }, 250);
            });
        },

        /**
         * Setup accessibility features
         */
        setupAccessibility: function() {
            // Add ARIA attributes to mega menu items
            $('.has-mega-menu').each(function() {
                var $item = $(this);
                var $link = $item.find('> a');
                var $panel = $item.find('.mega-menu-panel');

                $link.attr({
                    'aria-haspopup': 'true',
                    'aria-expanded': 'false'
                });

                $panel.attr({
                    'role': 'menu',
                    'aria-hidden': 'true'
                });
            });

            // Focus (Tab) reveals the panel through CSS :focus-within; position it too.
            $(document).on('focusin', '.has-mega-menu', function() {
                if (!MegaMenu.isMobile()) {
                    MegaMenu.positionPanel($(this));
                }
            });

            // Keyboard navigation - open on Enter/Space when focused
            $(document).on('keydown', '.has-mega-menu > a', function(e) {
                if (e.key === 'Enter' || e.key === ' ' || e.keyCode === 13 || e.keyCode === 32) {
                    e.preventDefault();
                    var $item = $(this).parent();

                    if (MegaMenu.isMobile()) {
                        MegaMenu.toggleMobile($item);
                    } else {
                        if ($item.hasClass('mega-menu-active')) {
                            $item.removeClass('mega-menu-active mega-menu-pinned');
                            MegaMenu.updateAria($item, false);
                        } else {
                            // Close other open mega menus
                            $('.has-mega-menu.mega-menu-active').each(function() {
                                $(this).removeClass('mega-menu-active mega-menu-pinned');
                                MegaMenu.updateAria($(this), false);
                            });

                            MegaMenu.positionPanel($item);
                            $item.addClass('mega-menu-active');
                            MegaMenu.updateAria($item, true);

                            // Focus first link in panel
                            setTimeout(function() {
                                $item.find('.mega-menu-panel a').first().focus();
                            }, 100);
                        }
                    }
                }
            });

            // Arrow key navigation within mega menu panel
            $(document).on('keydown', '.mega-menu-panel', function(e) {
                var $panel = $(this);
                var $links = $panel.find('a:visible');
                var currentIndex = $links.index(document.activeElement);

                switch (e.key || e.keyCode) {
                    case 'ArrowDown':
                    case 40:
                        e.preventDefault();
                        if (currentIndex < $links.length - 1) {
                            $links.eq(currentIndex + 1).focus();
                        }
                        break;

                    case 'ArrowUp':
                    case 38:
                        e.preventDefault();
                        if (currentIndex > 0) {
                            $links.eq(currentIndex - 1).focus();
                        } else {
                            // Move focus back to trigger link
                            $panel.closest('.has-mega-menu').find('> a').focus();
                        }
                        break;

                    case 'Tab':
                    case 9:
                        // Close menu when tabbing out of last link
                        if (!e.shiftKey && currentIndex === $links.length - 1) {
                            var $item = $panel.closest('.has-mega-menu');
                            $item.removeClass('mega-menu-active mega-menu-pinned mega-menu-mobile-open');
                            MegaMenu.updateAria($item, false);
                        }
                        break;
                }
            });
        },

        /**
         * Toggle mobile mega menu
         */
        toggleMobile: function($item) {
            var isOpen = $item.hasClass('mega-menu-mobile-open');
            var $panel = $item.find('.mega-menu-panel');

            // Close other open mega menus
            $('.has-mega-menu.mega-menu-mobile-open').not($item).each(function() {
                $(this).removeClass('mega-menu-mobile-open');
                $(this).find('.mega-menu-panel').slideUp(this.settings ? this.settings.animationDuration : 300);
                MegaMenu.updateAria($(this), false);
            });

            // Toggle current item
            if (isOpen) {
                $item.removeClass('mega-menu-mobile-open');
                $panel.slideUp(this.settings.animationDuration);
                this.updateAria($item, false);
            } else {
                $item.addClass('mega-menu-mobile-open');
                $panel.slideDown(this.settings.animationDuration);
                this.updateAria($item, true);
            }
        },

        /**
         * Close all mega menus
         */
        closeAll: function() {
            $('.has-mega-menu').each(function() {
                var $item = $(this);
                $item.removeClass('mega-menu-active mega-menu-pinned mega-menu-mobile-open');
                MegaMenu.updateAria($item, false);

                if (MegaMenu.isMobile()) {
                    $item.find('.mega-menu-panel').slideUp(MegaMenu.settings.animationDuration);
                }
            });
        },

        /**
         * Update ARIA attributes
         */
        updateAria: function($item, isOpen) {
            var $link = $item.find('> a');
            var $panel = $item.find('.mega-menu-panel');

            $link.attr('aria-expanded', isOpen ? 'true' : 'false');
            $panel.attr('aria-hidden', isOpen ? 'false' : 'true');
        },

        /**
         * Position the mega menu panel (8.3.0, C1)
         *
         * The panel is position:absolute, and its containing block is the menu item <li>
         * (position:relative in style.less and mega-menu.less) -- not #cssmenu, as this
         * used to assume. So every offset is measured from the item: the old code
         * subtracted the menu's left edge and left the panel shifted right by the item's
         * offset inside the menu (third column off screen; the sticky header far worse).
         *
         *   full       the whole viewport (clientWidth: no scrollbar, no horizontal scroll)
         *   contained  the header container this menu sits in (falls back to the first
         *              visible .container, then to the viewport)
         *   auto       the content's own width under the item, nudged left if it would
         *              run off the right edge
         *
         * Called on hover, focus and keyboard open, and again on resize.
         */
        positionPanel: function($item) {
            var $panel = $item.children('.mega-menu-panel');

            if (!$panel.length || this.isMobile()) return;

            var itemRect = $item[0].getBoundingClientRect();
            var vw = document.documentElement.clientWidth;

            if ($item.hasClass('mega-menu-width-full')) {
                $panel.css({
                    left: -itemRect.left + 'px',
                    width: vw + 'px'
                });
            } else if ($item.hasClass('mega-menu-width-contained')) {
                var $container = $item.closest('.container');

                if (!$container.length) {
                    $container = $('.container:visible').first();
                }

                var c = $container.length
                    ? $container[0].getBoundingClientRect()
                    : { left: 0, width: vw };

                $panel.css({
                    left: (c.left - itemRect.left) + 'px',
                    width: Math.min(c.width, vw) + 'px'
                });
            } else {
                // Auto: measure at its natural spot, then keep it on screen.
                $panel.css({ left: '', width: '' });
                var pw = $panel[0].getBoundingClientRect().width;
                var over = itemRect.left + pw - (vw - 8);

                if (over > 0) {
                    $panel.css('left', -Math.min(over, Math.max(0, itemRect.left - 8)) + 'px');
                }
            }
        },

        /**
         * Handle window resize
         */
        handleResize: function() {
            if (!this.isMobile()) {
                // Reset mobile state when switching to desktop
                $('.has-mega-menu').removeClass('mega-menu-mobile-open mega-menu-pinned');
                $('.mega-menu-panel').css('display', '');

                // Update ARIA for all
                $('.has-mega-menu').each(function() {
                    MegaMenu.updateAria($(this), false);
                });

                // The offsets are viewport measurements; recompute them (C1).
                $('.has-mega-menu').each(function() {
                    MegaMenu.positionPanel($(this));
                });
            } else {
                // Desktop offsets would push the in-flow mobile panel sideways.
                $('.mega-menu-panel').css({ left: '', width: '' });
            }
        },

        /**
         * Check if currently in mobile view
         */
        isMobile: function() {
            return $(window).width() <= this.settings.breakpoint;
        }
    };

    // Initialize when DOM is ready
    $(document).ready(function() {
        MegaMenu.init();
    });

    // Also init after AJAX content loads (for dynamic menus)
    $(document).ajaxComplete(function() {
        setTimeout(function() {
            MegaMenu.setupAccessibility();
        }, 100);
    });

})(jQuery);

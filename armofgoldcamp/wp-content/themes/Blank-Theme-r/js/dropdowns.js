/**
 * Blank Theme desktop dropdowns (#cssmenu main menu, #cssmenu2 sticky menu). 8.3.0
 *
 * The dropdowns open with CSS :hover as they always have. This script adds what CSS
 * cannot do on its own (CSS side: less/menu-dropdowns.less):
 *
 *   A1  Flip at the screen edge: measure a dropdown as it opens and, if it would run off
 *       the right edge, open it to the left instead (.bt-flip). Re-measured on every open,
 *       and reset on resize.
 *   A6  Keyboard: tabbing into a menu item opens its dropdown (.bt-open), Esc closes it and
 *       returns focus to the parent, aria-expanded is kept up to date.
 *       Touch (tablets at desktop width): the first tap on a parent opens its dropdown, the
 *       second tap follows the link; a tap outside closes it.
 *   A7  Optional hover intent (switch "Forgiving dropdown hover"): a short close delay, and
 *       no jumping to a neighbouring item's dropdown while moving into a submenu.
 *
 * Mega menu items are left to js/mega-menu.js. Below the desktop breakpoint nothing here
 * runs; the mobile menus have their own scripts.
 */
(function () {
	'use strict';

	// wp_localize_script() sends every value as a string, and !!"0" is true.
	var cfg = window.btDropdowns || {};
	var MIN = parseInt(cfg.min, 10) || 992;
	var INTENT = String(cfg.intent) === '1';
	var OPEN_DELAY = 120;   // ms before switching to a neighbour while another dropdown is open
	var CLOSE_DELAY = 300;  // ms a dropdown stays open after the pointer leaves it

	var menus = document.querySelectorAll('#cssmenu, #cssmenu2');
	if (!menus.length || !document.documentElement.classList) {
		return;
	}

	var keyboard = false;      // was the last interaction a key press?
	var refocusing = false;    // focus moved by this script (Esc), not by the user
	var touchInfo = null;      // { li, wasOpen } from the pointerdown that starts a tap

	function isDesktop() {
		return window.innerWidth >= MIN;
	}

	function subOf(li) {
		for (var c = li.firstElementChild; c; c = c.nextElementSibling) {
			if (c.tagName === 'UL') {
				return c;
			}
		}
		return null;
	}

	function linkOf(li) {
		var a = li.firstElementChild;
		return a && a.tagName === 'A' ? a : null;
	}

	/** A plain dropdown parent: has a submenu, and is not a mega menu or inside one. */
	function isParent(li) {
		return li && li.tagName === 'LI' && subOf(li) && !li.classList.contains('has-mega-menu')
			&& !li.closest('.mega-menu-panel');
	}

	function setExpanded(li, open) {
		var a = linkOf(li);
		if (a) {
			a.setAttribute('aria-expanded', open ? 'true' : 'false');
		}
	}

	/* ---- A1: flip ------------------------------------------------------------ */

	function place(li) {
		var ul = subOf(li);
		if (!ul) {
			return;
		}
		li.classList.remove('bt-flip', 'bt-flip-r');

		var r = ul.getBoundingClientRect();
		if (r.width === 0 || r.left < -5000) {
			return; // not actually open (e.g. hover intent is holding it back)
		}

		var vw = document.documentElement.clientWidth;
		var margin = 4;

		if (r.right > vw - margin) {
			var overRight = r.right - (vw - margin);
			li.classList.add('bt-flip');
			var f = ul.getBoundingClientRect();
			// Keep whichever side overflows less (a dropdown wider than both gaps).
			if (f.left < margin && (margin - f.left) > overRight) {
				li.classList.remove('bt-flip');
			}
		} else if (r.left < margin) {
			li.classList.add('bt-flip-r'); // only has an effect in an align-right menu
		}
	}

	/* ---- open / close (.bt-open) ---------------------------------------------- */

	function open(li) {
		if (!isParent(li)) {
			return;
		}
		// Close siblings (and anything open under them) first.
		var sibs = li.parentElement ? li.parentElement.children : [];
		for (var i = 0; i < sibs.length; i++) {
			if (sibs[i] !== li) {
				close(sibs[i]);
			}
		}
		cancelClose(li);
		li.classList.add('bt-open');
		setExpanded(li, true);
		place(li);
	}

	function close(li) {
		if (!li || !li.classList) {
			return;
		}
		cancelClose(li);
		cancelOpen(li);
		var opened = li.querySelectorAll('li.bt-open');
		for (var i = 0; i < opened.length; i++) {
			opened[i].classList.remove('bt-open');
			setExpanded(opened[i], false);
		}
		if (li.classList.contains('bt-open')) {
			li.classList.remove('bt-open');
			setExpanded(li, false);
		}
	}

	function closeAll(menu) {
		var opened = menu.querySelectorAll('li.bt-open');
		for (var i = 0; i < opened.length; i++) {
			close(opened[i]);
		}
	}

	/* ---- timers for hover intent ---------------------------------------------- */

	function cancelClose(li) {
		if (li._btClose) {
			clearTimeout(li._btClose);
			li._btClose = null;
		}
	}

	function cancelOpen(li) {
		if (li._btOpen) {
			clearTimeout(li._btOpen);
			li._btOpen = null;
		}
	}

	function siblingOpen(li) {
		var sibs = li.parentElement ? li.parentElement.children : [];
		for (var i = 0; i < sibs.length; i++) {
			if (sibs[i] !== li && sibs[i].classList.contains('bt-open')) {
				return true;
			}
		}
		return false;
	}

	/* ---- wire up each menu ---------------------------------------------------- */

	function init(menu) {
		var parents = menu.querySelectorAll('li');

		for (var i = 0; i < parents.length; i++) {
			if (!isParent(parents[i])) {
				continue;
			}
			var a = linkOf(parents[i]);
			if (a) {
				a.setAttribute('aria-haspopup', 'true');
				if (!a.hasAttribute('aria-expanded')) {
					a.setAttribute('aria-expanded', 'false');
				}
			}
			bindParent(parents[i]);
		}

		if (INTENT) {
			menu.classList.add('bt-intent');
		}

		// A6 keyboard: open the chain of dropdowns that contains the focused link.
		menu.addEventListener('focusin', function (e) {
			if (!isDesktop() || !keyboard || refocusing) {
				return;
			}
			var li = e.target.closest('li');
			var chain = [];
			while (li && menu.contains(li)) {
				if (isParent(li)) {
					chain.unshift(li);
				}
				li = li.parentElement ? li.parentElement.closest('li') : null;
			}
			// Close everything not in the chain, then open the chain top-down.
			var opened = menu.querySelectorAll('li.bt-open');
			for (var k = 0; k < opened.length; k++) {
				if (chain.indexOf(opened[k]) === -1) {
					opened[k].classList.remove('bt-open');
					setExpanded(opened[k], false);
				}
			}
			for (var j = 0; j < chain.length; j++) {
				if (!chain[j].classList.contains('bt-open')) {
					open(chain[j]);
				}
			}
		});

		menu.addEventListener('focusout', function () {
			setTimeout(function () {
				if (!menu.contains(document.activeElement)) {
					closeAll(menu);
				}
			}, 0);
		});

		menu.addEventListener('keydown', function (e) {
			if ((e.key === 'Escape' || e.key === 'Esc') && isDesktop()) {
				var li = e.target.closest('li.bt-open') || (e.target.closest('li') && e.target.closest('li').parentElement.closest('li.bt-open'));
				if (li) {
					close(li);
					var a = linkOf(li);
					if (a) {
						// Moving focus to the parent would otherwise reopen the dropdown
						// we just closed (focusin above), needing a second Esc.
						refocusing = true;
						a.focus();
						refocusing = false;
					}
					e.preventDefault();
				}
			}
		});
	}

	function bindParent(li) {
		var a = linkOf(li);

		// A1 without hover intent: :hover has already opened it by the time this runs.
		li.addEventListener('mouseenter', function () {
			if (!INTENT && isDesktop()) {
				place(li);
			}
		});

		// A7: pointer events so a tap (pointerType touch) is never mistaken for a hover.
		if (INTENT && window.PointerEvent) {
			li.addEventListener('pointerenter', function (e) {
				if (e.pointerType !== 'mouse' || !isDesktop()) {
					return;
				}
				cancelClose(li);
				if (li.classList.contains('bt-open')) {
					return;
				}
				if (siblingOpen(li)) {
					cancelOpen(li);
					li._btOpen = setTimeout(function () {
						li._btOpen = null;
						open(li);
					}, OPEN_DELAY);
				} else {
					open(li);
				}
			});
			li.addEventListener('pointerleave', function (e) {
				if (e.pointerType !== 'mouse' || !isDesktop()) {
					return;
				}
				cancelOpen(li);
				cancelClose(li);
				li._btClose = setTimeout(function () {
					li._btClose = null;
					close(li);
				}, CLOSE_DELAY);
			});
		}

		if (!a) {
			return;
		}

		// A5/A6 touch: first tap opens, second tap follows the link (or, for a parent
		// that is not a link, closes it again).
		a.addEventListener('pointerdown', function (e) {
			touchInfo = (e.pointerType === 'touch' || e.pointerType === 'pen')
				? { li: li, wasOpen: li.classList.contains('bt-open') }
				: null;
		});

		a.addEventListener('click', function (e) {
			if (!isDesktop() || !touchInfo || touchInfo.li !== li) {
				return;
			}
			var wasOpen = touchInfo.wasOpen;
			touchInfo = null;

			if (!wasOpen) {
				e.preventDefault();
				open(li);
			} else if (a.getAttribute('onclick')) {
				// Toggle-only parent: second tap closes.
				close(li);
			}
		});
	}

	for (var m = 0; m < menus.length; m++) {
		init(menus[m]);
	}

	document.addEventListener('keydown', function (e) {
		if (e.key === 'Tab') {
			keyboard = true;
		}
	}, true);

	document.addEventListener('pointerdown', function (e) {
		keyboard = false;
		// A tap or click outside a menu closes what keyboard/touch opened.
		for (var i = 0; i < menus.length; i++) {
			if (!menus[i].contains(e.target)) {
				closeAll(menus[i]);
			}
		}
	}, true);

	var resizeTimer;
	window.addEventListener('resize', function () {
		clearTimeout(resizeTimer);
		resizeTimer = setTimeout(function () {
			for (var i = 0; i < menus.length; i++) {
				var flipped = menus[i].querySelectorAll('.bt-flip, .bt-flip-r');
				for (var j = 0; j < flipped.length; j++) {
					flipped[j].classList.remove('bt-flip', 'bt-flip-r');
				}
				if (!isDesktop()) {
					closeAll(menus[i]);
				} else {
					var opened = menus[i].querySelectorAll('li.bt-open');
					for (var k = 0; k < opened.length; k++) {
						place(opened[k]);
					}
				}
			}
		}, 150);
	});
})();

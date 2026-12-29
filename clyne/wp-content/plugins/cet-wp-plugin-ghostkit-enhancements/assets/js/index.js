(function ($){
	$(document).ready(function() {
		// Top-level element to easily capture each dropdown and its children
		const elements = $('.ghostkit-accordion-item'),

			// The actual dropdowns that need the aria-expanded attribute
			dropdowns = [];

		if (elements.length === 0) {
			return;
		}

		// Initialize aria-expanded to false for each dropdown and store the dropdown elements
		elements.each(function() {
			const dropdown = $(this).find('a');
			dropdowns.push(dropdown);
			dropdown.attr('aria-expanded', 'false');
		});

		// Add click event listeners to each top-level element to toggle aria-expanded and close other dropdowns
		for (let i = 0; i < elements.length; i++) {
			$(elements[i]).on('click', function () {
				const isExpanded = dropdowns[i].attr('aria-expanded') === 'true';
				dropdowns[i].attr('aria-expanded', !isExpanded);

				for (let j = 0; j < elements.length; j++) {
					if (i === j) {
						continue;
					}

					dropdowns[j].attr('aria-expanded', 'false');
				}
			});
		}
	});
})(jQuery);
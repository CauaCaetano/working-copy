( function () {
    document.addEventListener( 'DOMContentLoaded', function () {

        /**
         * This JS function is responsible for tracking form submissions from tee time booking iframes
         * to push events to Google Tag Manager via dataLayer. It listens for postMessage events from iframes.
         * 
         * It covers 2 cases: 
         * 1) iframe is already present on a page,
         * 2) iframe is added by a JS script, for this case Mutation Observer is needed
         */
        const FormSubmitTracker = {
            // Configuration
            // Allowed hostname suffixes (matched against the parsed hostname, never a substring)
            allowedHostSuffixes: [
                ".svc.golf",
                ".book.teeitup.com",
                ".book.teeitup.golf"
            ],

            // The event name to listen for in postMessage from iframe
            EVENT_NAME: "form_submitted",

            // State
            observer: null,
            isListening: false,

            // Helpers
            getIframes() {
                return Array.from(document.querySelectorAll("iframe"));
            },

            // True only for URLs whose hostname ends with an allowed suffix
            isAllowedUrl(url) {
                if (!url) return false;

                let parsed;
                try {
                    parsed = new URL(url, window.location.href);
                } catch {
                    return false;
                }

                return this.allowedHostSuffixes.some((suffix) =>
                    parsed.hostname.endsWith(suffix)
                );
            },

            iframeMatches(iframe) {
                if (!iframe || !iframe.src) return false;

                return this.isAllowedUrl(iframe.src);
            },

            findTargetIframe() {
                return this.getIframes().find((iframe) =>
                    this.iframeMatches(iframe)
                );
            },

            // Message handler
            onMessage(event) {

                if (!this.isAllowedUrl(event.origin)) return;

                if (!event.data || event.data.event !== this.EVENT_NAME) return;

                window.dataLayer = Array.isArray(window.dataLayer)
                    ? window.dataLayer
                    : [];
                window.dataLayer.push({
                    event: this.EVENT_NAME,
                    formType: event.data.value
                });
            },

            // Attach listener once
            bindListener() {
                if (this.isListening) return;

                window.addEventListener("message", (e) => this.onMessage(e));
                this.isListening = true;
            },

            // Stop observing DOM
            stopWatching() {
                if (!this.observer) return;

                this.observer.disconnect();
                this.observer = null;
            },

            // Core check logic
            check() {
                const targetIframe = this.findTargetIframe();

                if (targetIframe) {
                    this.bindListener();
                    this.stopWatching();
                }
            },

            // Observe DOM for dynamically added iframes
            watch() {
                if (this.observer) return;

                this.observer = new MutationObserver(() => this.check());

                this.observer.observe(document.documentElement, {
                    childList: true,
                    subtree: true,
                    attributes: true,
                    attributeFilter: ["src"]
                });
            },

            // Entry point
            init(options = {}) {
                // Allow override of allowedHostSuffixes
                if (options.allowedHostSuffixes) {
                    this.allowedHostSuffixes = Array.isArray(options.allowedHostSuffixes)
                        ? options.allowedHostSuffixes
                        : [options.allowedHostSuffixes];
                }

                // Initial check
                this.check();

                // Start observing if not yet matched
                if (!this.isListening) {
                    this.watch();
                }
            }
        };

        // Init
        FormSubmitTracker.init();

    });
} )();

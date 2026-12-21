// A carousel plugin wrapped in an IIFE that takes an alternative DOM library when the page defines one, else the
// provided jQuery. A clobbered global is an element, which can't be called, so the plugin throws at $(element).
(function ($, window, document) {
    function preload(images) {
        images.each(function (i, element) {
            element = $(element);
            $(new Image()).one("load", function () { element.css("opacity", 1); }).attr("src", element.attr("src") || element.attr("data-src"));
        });
    }
    window.preload = preload;
})(window.AltQuery || __provided_jQuery, window, document);

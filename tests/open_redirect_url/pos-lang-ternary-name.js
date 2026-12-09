var switchLang = function (lang, router) {
    var q = "" === window.location.search ? "" : window.location.search,
        next = lang + router.pathname + q;
    return (window.location.href = next);
};

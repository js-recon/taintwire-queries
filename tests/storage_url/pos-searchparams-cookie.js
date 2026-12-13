// OAuth callback: ?token= read through useSearchParams() is written to a cookie (login CSRF).
function Callback() {
    var params = (0, nav.useSearchParams)();
    useEffect(() => {
        var tok = params.get("token");
        if (tok) document.cookie = "token=".concat(tok, "; path=/");
    }, []);
}

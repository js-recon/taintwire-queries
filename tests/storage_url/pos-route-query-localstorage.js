// The login page stores ?accessToken= from the Vue route.
var page = {
    mounted: function () {
        var e = this;
        if (e.$route.query.accessToken) localStorage.setItem("token", e.$route.query.accessToken);
    },
};

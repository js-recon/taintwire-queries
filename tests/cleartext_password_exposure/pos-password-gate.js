// A client-side password gate: the expected password ships in the bundle (a config field), and the page stores it once
// the typed one matches. Hygiene only: reported with a barrier.
var settings = { gatePassword: "open-sesame" };
var KEY = "gate_pw";
var gate = {
    data: function () {
        return { userPassword: "", password: settings.gatePassword, errorText: "" };
    },
    methods: {
        onLogin: function () {
            this.errorText = "";
            this.userPassword === this.password ? (this.setLoggedIn(true), localStorage.setItem(KEY, this.password)) : (this.errorText = "Wrong password");
        },
    },
};

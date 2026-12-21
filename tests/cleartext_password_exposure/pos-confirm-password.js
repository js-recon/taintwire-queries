// A sign-up form: the typed password is compared with its confirmation and then stored. The field is bound to the
// input, so it is what the user typed, not a password the bundle ships: reported, no barrier.
var form = {
    data: function () {
        return { password: "", confirmPassword: "" };
    },
    methods: {
        onInput: function (e) {
            this.password = e.target.value;
        },
        onSubmit: function () {
            if (this.password === this.confirmPassword) {
                localStorage.setItem("user_pw", this.password);
            }
        },
    },
};

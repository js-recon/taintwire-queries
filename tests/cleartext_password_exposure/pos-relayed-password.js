// A sign-up form filled through a setter, whose password is also relayed in a request body: the typed password is stored
// after the confirm check. Reported, no barrier.
var vm = {
    form: { password: "", confirm: "" },
    onInput: function (e) {
        this.$set(this.form, "password", e.target.value);
    },
    onSubmit: function (api) {
        this.error = "";
        api.register({ password: this.form.password });
        this.form.password === this.form.confirm ? localStorage.setItem("user_pw", this.form.password) : this.showError();
    },
};

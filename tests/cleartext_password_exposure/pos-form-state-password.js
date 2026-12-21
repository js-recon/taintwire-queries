// A sign-up form keeps its fields in a state object that starts empty and is updated through a computed key. The
// typed password is stored after the confirm check: reported, no barrier.
var form = {
    state: { password: "", confirm: "" },
    onChange: function (e) {
        this.state = Object.assign({}, this.state, { [e.target.name]: e.target.value });
    },
    onSubmit: function () {
        var s = this.state;
        s.password === s.confirm ? localStorage.setItem("user_pw", s.password) : alert("Passwords differ");
    },
};

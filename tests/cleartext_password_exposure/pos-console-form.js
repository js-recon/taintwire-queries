// A sign-up page logs its form object, password included, to the console. Hygiene only: reported with a barrier.
function SignUp(form) {
    function valid() {
        return !!form && !!form.email && !!form.password && "" !== form.password.trim();
    }
    console.log(form);
    console.log(valid());
    return valid();
}
SignUp({ email: "", password: "" });

// A login page sends the password to the API and stores the token of the response. Hygiene only: reported with a barrier.
async function login(api, form) {
    const res = await api.signIn(form.identifier, form.password);
    if (res.needsOtp) return res;
    localStorage.setItem("app_token", res.token);
    return res;
}

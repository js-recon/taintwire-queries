// The user's password is saved in localStorage through a small helper. Anything that later runs script on the origin
// can read it back: reported, no barrier.
function save(k, v) {
    try {
        localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
}
function onLogin(auth) {
    save("app_pw", auth.password);
    save("app_user", auth.user);
}
onLogin({ user: "a", password: "b" });

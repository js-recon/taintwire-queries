// Post-login redirect: ?next= read through useSearchParams() goes to router.push after the login succeeds.
function LoginPage() {
    var router = (0, nav.useRouter)(),
        next = (0, nav.useSearchParams)().get("next") || "/";
    return render({ onSuccess: () => { router.push(next); } });
}

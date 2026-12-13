// Router navigation to fixed or same-origin paths, and a non-router push of a query value.
function Page() {
    var router = (0, nav.useRouter)(),
        q = (0, nav.useSearchParams)().get("tab");
    router.push("/home");
    router.replace("/settings/" + q);
    var list = [];
    list.push(q);
}

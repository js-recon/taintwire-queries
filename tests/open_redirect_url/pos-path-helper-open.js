// Helpers that can return the value itself, or put it right after "/" or after an unknown base, a call after the helper, a table bound twice, a second helper in the other arm.
const routes = {
    back: (to) => (to ? to : "/home"),
    page: (name) => "/" + name,
    file: (name) => base + "/files/" + name,
    user: (id) => "/user/" + id,
    mixed: (id) => (flat ? "/user?id=" + id : id),
    cut: (id) => "/user/".replace("/user/", id),
};
let late = { user: (id) => "/user/" + id };
late = { user: (id) => id };
function Page() {
    const router = useRouter();
    const id = useSearchParams().get("id");
    return [
        () => router.push(routes.back(id)),
        () => router.push(routes.page(id)),
        () => router.push(routes.file(id)),
        () => router.push(routes.user(id).slice(6)),
        () => router.push(routes.cut(id)),
        () => router.push(routes[id](id)),
        () => router.push(routes.mixed(id)),
        () => router.push(late.user(id)),
        () => router.push(flat ? routes.user(id) : late.user(id)),
    ];
}

// Path helpers whose every return is fixed or starts with a fixed "/x": a method of a route table, a hook callback.
const routes = {
    home: () => "/",
    user: (id) => (flat ? "/user?id=".concat(encodeURIComponent(id)) : "/user/".concat(id)),
    edit: function (id) {
        if (flat) return "/admin/edit?id=" + id;
        return `/admin/${id}/edit`;
    },
};
function Page() {
    const router = useRouter();
    const id = useSearchParams().get("id");
    const chat = (0, react.useCallback)((c = id) => {
        let q;
        return (q = new URLSearchParams()), c && q.set("c", c), `/chat?${q.toString()}`;
    }, [id]);
    const a = () => router.push(routes.user(id));
    const b = () => id && router.push(routes.edit(id));
    const c = () => router.replace(chat(id));
    return [a, b, c];
}

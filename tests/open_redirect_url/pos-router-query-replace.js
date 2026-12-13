// Pages router: the destructured query value goes to router.replace.
function Page() {
    var r = (0, router.useRouter)();
    var { target: t } = r.query;
    var dest = Array.isArray(t) ? t[0] : t;
    useEffect(() => { if (dest && dest.startsWith("/")) r.replace(dest); }, [dest]);
}

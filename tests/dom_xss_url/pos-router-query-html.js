// A CMS block replaces a placeholder with the raw query value and renders it as HTML.
function ContentBlock(props) {
    var id = (0, router.useRouter)().query?.orderid;
    return (0, jsx.jsx)("div", { dangerouslySetInnerHTML: { __html: props.html.replaceAll("##id##", id) } });
}

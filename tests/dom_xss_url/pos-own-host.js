function currentUrl(e) {
    return new URL(globalThis.location.href);
}
var u = currentUrl(1);
var head = { script: [] };
head.script.push({ id: "conf", innerHTML: `window.siteHost="${u.hostname || u.host}";` });
document.getElementById("conf").innerHTML = `window.siteHost="${u.hostname}";`;

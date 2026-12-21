// The referrer kept in an attribution cookie whose name is a template: reported with a barrier.
function setAttribution(kind, value, attrs) {
    return (document.cookie = `ref_attribution_${kind}=${value}${attrs}; path=/`);
}
setAttribution("referrer", document.referrer, "");

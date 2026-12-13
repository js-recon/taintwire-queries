// A form submission object keeps its target URL in a field named location; nothing navigates.
function expand(url) {
    return new URL(url.toString(), document.baseURI);
}
class Submission {
    constructor(form) {
        this.form = form;
        this.location = expand(form.getAttribute('action') || '');
    }
}
new Submission(document.forms[0]);

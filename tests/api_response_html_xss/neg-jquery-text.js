function updateLabel() {
    var choices = jQuery(this);
    const label = choices.find("option:selected").text();
    jQuery("#selected-label").html(label);
}
updateLabel.call(document.getElementById("choices"));

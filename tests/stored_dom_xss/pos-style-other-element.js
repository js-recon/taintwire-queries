// Not a <style> element: a <div>, or a name that also holds a <div>, parses the stored value as HTML.
var saved = localStorage.getItem("banner");
var box = document.createElement("div");
box.innerHTML = saved;
var el = document.createElement("style");
if (saved.length > 100) el = document.createElement("div");
el.innerHTML = saved;

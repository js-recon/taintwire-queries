const delay = Number(location.hash.slice(1));
function tick(d) {
    console.log(d);
}
const later = () => tick(delay);
setTimeout(tick.bind(null, delay), 450);
setTimeout(later, delay);
setTimeout(later.bind(null, location.hash), delay);
setInterval(tick, delay);

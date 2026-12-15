// A console log level from the fragment kept in localStorage: a debug setting. Reported with a barrier.
var params = new URLSearchParams(window.location.hash.substring(1)),
    level = params.get("app_log_level");
level && localStorage.setItem("app_log_level", level);

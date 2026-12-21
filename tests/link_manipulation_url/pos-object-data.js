const embed = document.createElement('object');
embed.data = decodeURIComponent(location.hash.slice(1));
document.body.appendChild(embed);

// Bundled photographic-style scenery, selected from the current weather.
// The procedural canvas stays underneath as an offline image-load fallback.
(function () {
  'use strict';
  var generation = 0, current = -1, requested = '';

  function select(state) {
    var night = state.phase === 'night', twilight = state.phase === 'dawn' || state.phase === 'dusk';
    var cloudy = state.kind === 'cloudy' || state.cloud > 0.72;
    var asset, filter = 'none';
    if (state.kind === 'snow' || state.kind === 'fog' || state.kind === 'storm') {
      asset = state.kind;
      if (night) filter = 'brightness(0.3) saturate(0.65)';
    } else if (state.kind === 'drizzle' || state.kind === 'rain') {
      asset = night ? 'rainy-night' : 'rainy-day';
    } else if (twilight) {
      asset = state.phase === 'dawn' ? 'sunrise' : 'sunset';
      if (cloudy) filter = 'brightness(0.8) saturate(0.5)';
      return { asset: asset, filter: filter };
    } else if (night) {
      asset = cloudy ? 'cloudy-night' : 'night';
    } else {
      asset = cloudy ? 'overcast' : state.kind === 'partly' ? 'partly' : 'clear';
    }
    if (twilight) filter = 'brightness(0.7) sepia(0.22) saturate(0.8)';
    return { asset: asset, filter: filter };
  }

  function render(element, state) {
    var scene = select(state), key = scene.asset + '|' + scene.filter + '|' + state.kind;
    if (key === requested) return;
    requested = key;
    var ticket = ++generation, image = new Image();
    var url = 'css/landscapes/' + scene.asset + '.png';
    image.onload = function () {
      if (ticket !== generation) return;
      var layers = element.querySelectorAll('.landscape-layer'), next = current === 0 ? 1 : 0;
      layers[next].style.backgroundImage = 'url("' + url + '")';
      layers[next].style.filter = scene.filter;
      layers[next].style.opacity = '1';
      if (current >= 0) layers[current].style.opacity = '0';
      current = next;
      element.dataset.weather = state.kind;
      element.dataset.scene = scene.asset;
    };
    image.onerror = function () {
      if (ticket !== generation) return;
      Array.prototype.forEach.call(element.querySelectorAll('.landscape-layer'), function (layer) {
        layer.style.opacity = '0';
      });
      current = -1;
      requested = '';
      delete element.dataset.weather;
      delete element.dataset.scene;
    };
    image.src = url;
  }

  window.TVLandscape = { render: render, select: select };
})();

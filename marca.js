/* Valca · capa visual (va con marca.css). No cambia datos ni lógica:
   1) en las respuestas de la API cambia el color de cada kit por el color oficial del producto
      (el mismo de valca.cl/pages/retail), así los botones y muestras de kit salen con su color;
   2) cuando la API devuelve una creadora con kit, marca <html data-kit="…"> para que la app
      tome el color y la foto de ese producto.
   Si algo falla, devuelve la respuesta original tal cual. */
(function(){
  var COLOR = { ceras:'#40717F', talones:'#0A72B4', capilar:'#DE7A2F', estrias:'#574872', intima:'#8A3066', postsolar:'#F47F5C' };
  var API = 'cloudfunctions.net/canje';
  var html = document.documentElement;
  var orig = window.fetch;
  if (!orig) return;

  function ponerKit(c){
    if (c && typeof c.kit === 'string' && COLOR[c.kit]) html.setAttribute('data-kit', c.kit);
  }
  function retocar(j){
    var cambio = false;
    var m = j && j.marca;
    if (m && Array.isArray(m.opciones)) m.opciones.forEach(function(o){
      if (o && COLOR[o.id] && o.hex !== COLOR[o.id]) { o.hex = COLOR[o.id]; cambio = true; }
    });
    if (j && j.creadora) ponerKit(j.creadora);
    return cambio;
  }

  window.fetch = function(input, init){
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var p = orig.apply(this, arguments);
    if (url.indexOf(API) < 0) return p;
    return p.then(function(r){
      var ct = (r.headers && r.headers.get('content-type')) || '';
      if (!r.ok || ct.indexOf('json') < 0) return r;
      return r.clone().json().then(function(j){
        if (!retocar(j)) return r;
        return new Response(JSON.stringify(j), { status: r.status, statusText: r.statusText, headers: r.headers });
      }, function(){ return r; });
    });
  };

  // En la app, seguir el kit de la creadora también cuando cambia sin pasar por la API (demo, cambio de kit).
  if (html.getAttribute('data-p') === 'app') setInterval(function(){
    try { if (typeof D !== 'undefined' && D && D.kit !== html.getAttribute('data-kit')) ponerKit(D); } catch (e) {}
  }, 800);

  // Config guardada de una visita anterior (10 min): también con los colores nuevos.
  try {
    for (var i = 0; i < sessionStorage.length; i++) {
      var k = sessionStorage.key(i);
      if (!/^canje_cfg_/.test(k)) continue;
      var c = JSON.parse(sessionStorage.getItem(k) || 'null');
      if (c && c.cfg && retocar({ marca: c.cfg })) sessionStorage.setItem(k, JSON.stringify(c));
    }
  } catch (e) {}
})();

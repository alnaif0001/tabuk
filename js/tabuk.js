/* Tabuk only: the month picker on before.html */
(function(){'use strict';var d=document,w=d.getElementById('months');if(!w)return;
var M=JSON.parse(w.dataset.months),b=[].slice.call(w.querySelectorAll('[data-m]')),$=function(i){return d.getElementById(i)},
 set=function(n){var a=M[n];$('mo-h').textContent=a[0]+'°';$('mo-l').textContent=a[1]+'°';$('mo-s').textContent=a[2]+'°';$('mo-t').textContent=a[3];b.forEach(function(x,i){x.setAttribute('aria-pressed',String(i===n))})};
b.forEach(function(x,i){x.addEventListener('click',function(){set(i)})});set(new Date(Date.now()+108e5).getUTCMonth())})();

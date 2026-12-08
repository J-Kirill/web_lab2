(function () {
  function toFragment(nodes) {
    var frag = document.createDocumentFragment();
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      frag.appendChild(typeof n === 'string' ? document.createTextNode(n) : n);
    }
    return frag;
  }

  var proto = Element.prototype;

  if (!proto.remove) {
    proto.remove = function () {
      if (this.parentNode) this.parentNode.removeChild(this);
    };
  }
  if (!proto.prepend) {
    proto.prepend = function () {
      this.insertBefore(toFragment(arguments), this.firstChild);
    };
  }
  if (!proto.replaceChildren) {
    proto.replaceChildren = function () {
      while (this.lastChild) this.removeChild(this.lastChild);
      if (arguments.length) this.appendChild(toFragment(arguments));
    };
  }
})();

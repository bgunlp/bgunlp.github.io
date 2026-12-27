// Draws the dependency trees as nested lists (stands in for the original ECOTree library).
function ECOTree(name, container) { this.config = {}; this.container = container; this.nodes = []; }
ECOTree.SL_NONE = 0;
ECOTree.prototype.add = function (id, parent, label) { this.nodes.push([id, parent, label]); };
ECOTree.prototype.UpdateTree = function () {
  var nodes = this.nodes;
  function list(parent) {
    var items = nodes.filter(function (n) { return n[1] === parent; }).map(function (n) {
      return '<li>' + n[2].replace(/<br ?\/?>/g, ' ') + list(n[0]) + '</li>';
    });
    return items.length ? '<ul dir="rtl">' + items.join('') + '</ul>' : '';
  }
  document.getElementById(this.container).innerHTML = list(-1);
};

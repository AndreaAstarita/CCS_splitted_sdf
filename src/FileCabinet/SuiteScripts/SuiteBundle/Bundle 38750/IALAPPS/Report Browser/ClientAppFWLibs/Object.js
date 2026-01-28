// JavaScript Document
clu = {}
clu.cla = {}
clu.cla.FW = {}

clu.cla.FW.Object = function()
{
  var _L = new Object();
}

clu.cla.FW.classhelper = {}

clu.cla.FW.classhelper.extend = function (_P) {
  var _L = new Object();

  _L.oPrototype = new Function();
  _L.oPrototype.prototype = _P.oClassConstructor_Base.prototype;
  _P.oClassConstructor_Extend.prototype = new _L.oPrototype();
  _P.oClassConstructor_Extend.prototype.constructor = _P.oClassConstructor_Extend;
  _P.oClassConstructor_Extend.prototype._super = _P.oClassConstructor_Base
}
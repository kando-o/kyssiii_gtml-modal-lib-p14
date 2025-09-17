'use strict';

var react = require('react');
var jsxRuntime = require('react/jsx-runtime');
var reactRouterDom = require('react-router-dom');

var ModalContext = /*#__PURE__*/react.createContext();
var useModal = function useModal() {
  return react.useContext(ModalContext);
};

function Modal(_ref) {
  var modalId = _ref.modalId,
    title = _ref.title,
    _ref$enableCloseButto = _ref.enableCloseButton,
    enableCloseButton = _ref$enableCloseButto === void 0 ? true : _ref$enableCloseButto,
    _ref$enableBackdropCl = _ref.enableBackdropClose,
    enableBackdropClose = _ref$enableBackdropCl === void 0 ? true : _ref$enableBackdropCl,
    children = _ref.children;
  var _useModal = useModal(),
    modals = _useModal.modals,
    closeModal = _useModal.closeModal;
  if (!(modalId in modals) || !modals[modalId]) return null;
  return /*#__PURE__*/jsxRuntime.jsx("div", {
    className: "modal",
    onClick: function onClick() {
      if (enableBackdropClose) closeModal(modalId);
    },
    children: /*#__PURE__*/jsxRuntime.jsxs("div", {
      className: "modal-content",
      onClick: function onClick(e) {
        return e.stopPropagation();
      },
      children: [title && /*#__PURE__*/jsxRuntime.jsx("div", {
        className: "modal-title",
        children: title
      }), children, enableCloseButton && /*#__PURE__*/jsxRuntime.jsx("div", {
        className: "modal-btnClose",
        onClick: function onClick() {
          return closeModal(modalId);
        },
        children: "X"
      })]
    })
  });
}

function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _arrayWithHoles(r) {
  if (Array.isArray(r)) return r;
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = true,
      o = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) ; else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
    } catch (r) {
      o = true, n = r;
    } finally {
      try {
        if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function (r) {
      _defineProperty(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _slicedToArray(r, e) {
  return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _toPrimitive(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}

var ModalProvider = function ModalProvider(_ref) {
  var children = _ref.children;
  var location = reactRouterDom.useLocation();
  var _useState = react.useState({}),
    _useState2 = _slicedToArray(_useState, 2),
    modals = _useState2[0],
    setModals = _useState2[1];
  var openModal = function openModal(id) {
    setModals(function (prev) {
      return _objectSpread2(_objectSpread2({}, prev), {}, _defineProperty({}, id, true));
    });
  };
  var closeModal = function closeModal(id) {
    setModals(function (prev) {
      return _objectSpread2(_objectSpread2({}, prev), {}, _defineProperty({}, id, false));
    });
  };
  var closeAllModals = function closeAllModals(id) {
    setModals({});
  };

  // close all modals on location change
  react.useEffect(function () {
    if (Object.values(modals).some(function (isOpen) {
      return isOpen;
    }) && location) {
      closeAllModals();
    }
  }, [location]);
  return /*#__PURE__*/jsxRuntime.jsx(ModalContext.Provider, {
    value: {
      modals: modals,
      openModal: openModal,
      closeModal: closeModal,
      closeAllModals: closeAllModals
    },
    children: children
  });
};

exports.Modal = Modal;
exports.ModalProvider = ModalProvider;
exports.useModal = useModal;
//# sourceMappingURL=modal-lib.cjs.js.map

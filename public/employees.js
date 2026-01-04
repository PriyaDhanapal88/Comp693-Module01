"use strict";

var sally = 'Sally Smith';
var mark = 'Mark Martin';
var holly = 'Holly Unlikely';
//let amol = 'Amol Shookup'
var Robin = 'Robin Hood';
var kenedy = 'kenedy John';
var element = /*#__PURE__*/React.createElement("ul", {
  style: {
    'color': 'blue',
    'fontSize': '24px'
  }
}, /*#__PURE__*/React.createElement("li", null, Robin), /*#__PURE__*/React.createElement("li", null, sally), /*#__PURE__*/React.createElement("li", null, mark), /*#__PURE__*/React.createElement("li", null, holly), /*#__PURE__*/React.createElement("li", null, kenedy));
ReactDOM.render(element, document.getElementById('content'));
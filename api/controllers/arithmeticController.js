'use strict';

exports.calculate = function(req, res) {
  req.app.use(function(err, req, res, next) {
    if (res.headersSent) {
      return next(err);
    }

    res.status(400);
    res.json({ error: err.message });
  });

  var operations = {
    'add':      function(a,b) { return Number(a) + Number(b) },
    'subtract': function(a,b) { return +a + +b },
    'multiply': function(a,b) { return a * b },
    'divide':   function(a,b) { return +a / +b },
    'addThenMultiply': function(a,b,c) { return +a + +b * +c },
  };

  // Determine the operation

  if (! req.query.operation) {
    throw new Error("Unspecified operation");
  }

  var operation = operations[req.query.operation];

  if (! operation) {
    throw new Error("Invalid operation: " + req.query.operation);
  }

  // Validate operands

  if (! req.query.operand1) {
    throw new Error("Invalid operand1: " + req.query.operand1);
  }

  if (! req.query.operand2) {
    throw new Error("Invalid operand2: " + req.query.operand2);
  }

  res.json({ result: operation(req.query.operand1, req.query.operand2, req.query.operand3) });
};

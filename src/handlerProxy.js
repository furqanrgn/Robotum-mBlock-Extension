self.rpc.CONFIG.TIMEOUT = 42000;
self.rpc.CONFIG.HEARTBEAT = 4200;
const __context = {
  app: self.rpc.remote.app,
  getDevice: function getDevice(deviceId) {
    return new Proxy({}, {
      get(target, name) {
        if (name == "id") {
          return deviceId;
        }

        return function (...args) {
          let runDevice = __context.app.runDevice;
          return runDevice(deviceId, name, ...args);
        };
      }

    });
  }
};
!function (global) {
  "use strict";

  var Op = Object.prototype;
  var hasOwn = Op.hasOwnProperty;
  var undefined;
  var $Symbol = typeof Symbol === "function" ? Symbol : {};
  var iteratorSymbol = $Symbol.iterator || "@@iterator";
  var asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator";
  var toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag";
  var inModule = typeof module === "object";
  var runtime = global.regeneratorRuntime;

  if (runtime) {
    if (inModule) {
      module.exports = runtime;
    }

    return;
  }

  runtime = global.regeneratorRuntime = inModule ? module.exports || {} : {};

  function wrap(innerFn, outerFn, self, tryLocsList) {
    var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator;
    var generator = Object.create(protoGenerator.prototype);
    var context = new Context(tryLocsList || []);
    generator._invoke = makeInvokeMethod(innerFn, self, context);
    return generator;
  }

  runtime.wrap = wrap;

  function tryCatch(fn, obj, arg) {
    try {
      return {
        type: "normal",
        arg: fn.call(obj, arg)
      };
    } catch (err) {
      return {
        type: "throw",
        arg: err
      };
    }
  }

  var GenStateSuspendedStart = "suspendedStart";
  var GenStateSuspendedYield = "suspendedYield";
  var GenStateExecuting = "executing";
  var GenStateCompleted = "completed";
  var ContinueSentinel = {};

  function Generator() {}

  function GeneratorFunction() {}

  function GeneratorFunctionPrototype() {}

  var IteratorPrototype = {};

  IteratorPrototype[iteratorSymbol] = function () {
    return this;
  };

  var getProto = Object.getPrototypeOf;
  var NativeIteratorPrototype = getProto && getProto(getProto(values([])));

  if (NativeIteratorPrototype && NativeIteratorPrototype !== Op && hasOwn.call(NativeIteratorPrototype, iteratorSymbol)) {
    IteratorPrototype = NativeIteratorPrototype;
  }

  var Gp = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(IteratorPrototype);
  GeneratorFunction.prototype = Gp.constructor = GeneratorFunctionPrototype;
  GeneratorFunctionPrototype.constructor = GeneratorFunction;
  GeneratorFunctionPrototype[toStringTagSymbol] = GeneratorFunction.displayName = "GeneratorFunction";

  function defineIteratorMethods(prototype) {
    ["next", "throw", "return"].forEach(function (method) {
      prototype[method] = function (arg) {
        return this._invoke(method, arg);
      };
    });
  }

  runtime.isGeneratorFunction = function (genFun) {
    var ctor = typeof genFun === "function" && genFun.constructor;
    return ctor ? ctor === GeneratorFunction || (ctor.displayName || ctor.name) === "GeneratorFunction" : false;
  };

  runtime.mark = function (genFun) {
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(genFun, GeneratorFunctionPrototype);
    } else {
      genFun.__proto__ = GeneratorFunctionPrototype;

      if (!(toStringTagSymbol in genFun)) {
        genFun[toStringTagSymbol] = "GeneratorFunction";
      }
    }

    genFun.prototype = Object.create(Gp);
    return genFun;
  };

  runtime.awrap = function (arg) {
    return {
      __await: arg
    };
  };

  function AsyncIterator(generator) {
    function invoke(method, arg, resolve, reject) {
      var record = tryCatch(generator[method], generator, arg);

      if (record.type === "throw") {
        reject(record.arg);
      } else {
        var result = record.arg;
        var value = result.value;

        if (value && typeof value === "object" && hasOwn.call(value, "__await")) {
          return Promise.resolve(value.__await).then(function (value) {
            invoke("next", value, resolve, reject);
          }, function (err) {
            invoke("throw", err, resolve, reject);
          });
        }

        return Promise.resolve(value).then(function (unwrapped) {
          result.value = unwrapped;
          resolve(result);
        }, function (error) {
          return invoke("throw", error, resolve, reject);
        });
      }
    }

    var previousPromise;

    function enqueue(method, arg) {
      function callInvokeWithMethodAndArg() {
        return new Promise(function (resolve, reject) {
          invoke(method, arg, resolve, reject);
        });
      }

      return previousPromise = previousPromise ? previousPromise.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg();
    }

    this._invoke = enqueue;
  }

  defineIteratorMethods(AsyncIterator.prototype);

  AsyncIterator.prototype[asyncIteratorSymbol] = function () {
    return this;
  };

  runtime.AsyncIterator = AsyncIterator;

  runtime.async = function (innerFn, outerFn, self, tryLocsList) {
    var iter = new AsyncIterator(wrap(innerFn, outerFn, self, tryLocsList));
    return runtime.isGeneratorFunction(outerFn) ? iter : iter.next().then(function (result) {
      return result.done ? result.value : iter.next();
    });
  };

  function makeInvokeMethod(innerFn, self, context) {
    var state = GenStateSuspendedStart;
    return function invoke(method, arg) {
      if (state === GenStateExecuting) {
        throw new Error("Generator is already running");
      }

      if (state === GenStateCompleted) {
        if (method === "throw") {
          throw arg;
        }

        return doneResult();
      }

      context.method = method;
      context.arg = arg;

      while (true) {
        var delegate = context.delegate;

        if (delegate) {
          var delegateResult = maybeInvokeDelegate(delegate, context);

          if (delegateResult) {
            if (delegateResult === ContinueSentinel) continue;
            return delegateResult;
          }
        }

        if (context.method === "next") {
          context.sent = context._sent = context.arg;
        } else if (context.method === "throw") {
          if (state === GenStateSuspendedStart) {
            state = GenStateCompleted;
            throw context.arg;
          }

          context.dispatchException(context.arg);
        } else if (context.method === "return") {
          context.abrupt("return", context.arg);
        }

        state = GenStateExecuting;
        var record = tryCatch(innerFn, self, context);

        if (record.type === "normal") {
          state = context.done ? GenStateCompleted : GenStateSuspendedYield;

          if (record.arg === ContinueSentinel) {
            continue;
          }

          return {
            value: record.arg,
            done: context.done
          };
        } else if (record.type === "throw") {
          state = GenStateCompleted;
          context.method = "throw";
          context.arg = record.arg;
        }
      }
    };
  }

  function maybeInvokeDelegate(delegate, context) {
    var method = delegate.iterator[context.method];

    if (method === undefined) {
      context.delegate = null;

      if (context.method === "throw") {
        if (delegate.iterator.return) {
          context.method = "return";
          context.arg = undefined;
          maybeInvokeDelegate(delegate, context);

          if (context.method === "throw") {
            return ContinueSentinel;
          }
        }

        context.method = "throw";
        context.arg = new TypeError("The iterator does not provide a 'throw' method");
      }

      return ContinueSentinel;
    }

    var record = tryCatch(method, delegate.iterator, context.arg);

    if (record.type === "throw") {
      context.method = "throw";
      context.arg = record.arg;
      context.delegate = null;
      return ContinueSentinel;
    }

    var info = record.arg;

    if (!info) {
      context.method = "throw";
      context.arg = new TypeError("iterator result is not an object");
      context.delegate = null;
      return ContinueSentinel;
    }

    if (info.done) {
      context[delegate.resultName] = info.value;
      context.next = delegate.nextLoc;

      if (context.method !== "return") {
        context.method = "next";
        context.arg = undefined;
      }
    } else {
      return info;
    }

    context.delegate = null;
    return ContinueSentinel;
  }

  defineIteratorMethods(Gp);
  Gp[toStringTagSymbol] = "Generator";

  Gp[iteratorSymbol] = function () {
    return this;
  };

  Gp.toString = function () {
    return "[object Generator]";
  };

  function pushTryEntry(locs) {
    var entry = {
      tryLoc: locs[0]
    };

    if (1 in locs) {
      entry.catchLoc = locs[1];
    }

    if (2 in locs) {
      entry.finallyLoc = locs[2];
      entry.afterLoc = locs[3];
    }

    this.tryEntries.push(entry);
  }

  function resetTryEntry(entry) {
    var record = entry.completion || {};
    record.type = "normal";
    delete record.arg;
    entry.completion = record;
  }

  function Context(tryLocsList) {
    this.tryEntries = [{
      tryLoc: "root"
    }];
    tryLocsList.forEach(pushTryEntry, this);
    this.reset(true);
  }

  runtime.keys = function (object) {
    var keys = [];

    for (var key in object) {
      keys.push(key);
    }

    keys.reverse();
    return function next() {
      while (keys.length) {
        var key = keys.pop();

        if (key in object) {
          next.value = key;
          next.done = false;
          return next;
        }
      }

      next.done = true;
      return next;
    };
  };

  function values(iterable) {
    if (iterable) {
      var iteratorMethod = iterable[iteratorSymbol];

      if (iteratorMethod) {
        return iteratorMethod.call(iterable);
      }

      if (typeof iterable.next === "function") {
        return iterable;
      }

      if (!isNaN(iterable.length)) {
        var i = -1,
            next = function next() {
          while (++i < iterable.length) {
            if (hasOwn.call(iterable, i)) {
              next.value = iterable[i];
              next.done = false;
              return next;
            }
          }

          next.value = undefined;
          next.done = true;
          return next;
        };

        return next.next = next;
      }
    }

    return {
      next: doneResult
    };
  }

  runtime.values = values;

  function doneResult() {
    return {
      value: undefined,
      done: true
    };
  }

  Context.prototype = {
    constructor: Context,
    reset: function (skipTempReset) {
      this.prev = 0;
      this.next = 0;
      this.sent = this._sent = undefined;
      this.done = false;
      this.delegate = null;
      this.method = "next";
      this.arg = undefined;
      this.tryEntries.forEach(resetTryEntry);

      if (!skipTempReset) {
        for (var name in this) {
          if (name.charAt(0) === "t" && hasOwn.call(this, name) && !isNaN(+name.slice(1))) {
            this[name] = undefined;
          }
        }
      }
    },
    stop: function () {
      this.done = true;
      var rootEntry = this.tryEntries[0];
      var rootRecord = rootEntry.completion;

      if (rootRecord.type === "throw") {
        throw rootRecord.arg;
      }

      return this.rval;
    },
    dispatchException: function (exception) {
      if (this.done) {
        throw exception;
      }

      var context = this;

      function handle(loc, caught) {
        record.type = "throw";
        record.arg = exception;
        context.next = loc;

        if (caught) {
          context.method = "next";
          context.arg = undefined;
        }

        return !!caught;
      }

      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        var record = entry.completion;

        if (entry.tryLoc === "root") {
          return handle("end");
        }

        if (entry.tryLoc <= this.prev) {
          var hasCatch = hasOwn.call(entry, "catchLoc");
          var hasFinally = hasOwn.call(entry, "finallyLoc");

          if (hasCatch && hasFinally) {
            if (this.prev < entry.catchLoc) {
              return handle(entry.catchLoc, true);
            } else if (this.prev < entry.finallyLoc) {
              return handle(entry.finallyLoc);
            }
          } else if (hasCatch) {
            if (this.prev < entry.catchLoc) {
              return handle(entry.catchLoc, true);
            }
          } else if (hasFinally) {
            if (this.prev < entry.finallyLoc) {
              return handle(entry.finallyLoc);
            }
          } else {
            throw new Error("try statement without catch or finally");
          }
        }
      }
    },
    abrupt: function (type, arg) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];

        if (entry.tryLoc <= this.prev && hasOwn.call(entry, "finallyLoc") && this.prev < entry.finallyLoc) {
          var finallyEntry = entry;
          break;
        }
      }

      if (finallyEntry && (type === "break" || type === "continue") && finallyEntry.tryLoc <= arg && arg <= finallyEntry.finallyLoc) {
        finallyEntry = null;
      }

      var record = finallyEntry ? finallyEntry.completion : {};
      record.type = type;
      record.arg = arg;

      if (finallyEntry) {
        this.method = "next";
        this.next = finallyEntry.finallyLoc;
        return ContinueSentinel;
      }

      return this.complete(record);
    },
    complete: function (record, afterLoc) {
      if (record.type === "throw") {
        throw record.arg;
      }

      if (record.type === "break" || record.type === "continue") {
        this.next = record.arg;
      } else if (record.type === "return") {
        this.rval = this.arg = record.arg;
        this.method = "return";
        this.next = "end";
      } else if (record.type === "normal" && afterLoc) {
        this.next = afterLoc;
      }

      return ContinueSentinel;
    },
    finish: function (finallyLoc) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];

        if (entry.finallyLoc === finallyLoc) {
          this.complete(entry.completion, entry.afterLoc);
          resetTryEntry(entry);
          return ContinueSentinel;
        }
      }
    },
    "catch": function (tryLoc) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];

        if (entry.tryLoc === tryLoc) {
          var record = entry.completion;

          if (record.type === "throw") {
            var thrown = record.arg;
            resetTryEntry(entry);
          }

          return thrown;
        }
      }

      throw new Error("illegal catch attempt");
    },
    delegateYield: function (iterable, resultName, nextLoc) {
      this.delegate = {
        iterator: values(iterable),
        resultName: resultName,
        nextLoc: nextLoc
      };

      if (this.method === "next") {
        this.arg = undefined;
      }

      return ContinueSentinel;
    }
  };
}(function () {
  return this || typeof self === "object" && self;
}() || Function("return this")());
import { serialPort } from 'https://mblock-expanded.oss-cn-shenzhen.aliyuncs.com/015e089251944dd28644bb5aaf266b15.js';
let lastTime = 0;
let arduinoBoard;
let reportVersionTimeout;
const disableBlocks = {
  debug: [],
  upload: []
};
const mustLoginBlocks = [];

const triggerBlocksStatus = async (mode, app) => {};

const blockHandlers = {
  'firmwareSettingHandle': {
    handle: (app, device, info) => {
      const uploaderUI = app.getService('system.ui.firmware.uploader');

      if (uploaderUI) {
        uploaderUI.onOK(data => {
          device.uploadFirmware(data);
        });
        uploaderUI.onFail(err => {
          console.error(err);
        });
        uploaderUI.open(info);
      }
    },
    check: () => {
      return new Promise(async resolve => {
        var latest = '2.5';
        clearTimeout(reportVersionTimeout);

        if (!arduinoBoard) {
          await new Promise(res => {
            setTimeout(res, 100);
          });
        }

        if (!arduinoBoard) {
          resolve(true);
          return;
        }

        reportVersionTimeout = setTimeout(() => {
          console.log('should update firwarm!!');
          resolve(true);
        }, 5100);

        function versionHandler(e) {
          clearTimeout(reportVersionTimeout);
          console.log('firmata version: ', `${arduinoBoard.version.major}.${arduinoBoard.version.minor}`);
          let shouldUpdate = latest !== `${arduinoBoard.version.major}.${arduinoBoard.version.minor}`;
          arduinoBoard.removeListener('reportversion', versionHandler);
          resolve(shouldUpdate);
        }

        arduinoBoard.removeListener('reportversion', versionHandler);
        arduinoBoard.on('reportversion', versionHandler);
      });
    }
  },
  'getDigital': {
    onRun: async (args, app, device, block) => {
      if (isNaN(args.PORT)) {
        return '';
      }

      arduinoBoard.pinMode(Number(args.PORT), arduinoBoard.MODES.INPUT);
      return new Promise(resolve => {
        arduinoBoard.digitalRead(Number(args.PORT), value => {
          resolve(value);
        });
      });
    }
  },
  'getAnalog': {
    onRun: async (args, app, device, block) => {
      if (isNaN(args.PORT)) {
        return '';
      }

      arduinoBoard.pinMode(Number(args.PORT), arduinoBoard.MODES.INPUT);
      return new Promise(resolve => {
        arduinoBoard.analogRead(Number(args.PORT), value => {
          resolve(value);
        });
      });
    }
  },
  'setDigital': {
    onRun: async (args, app, device, block) => {
      if (isNaN(args.PORT)) {
        return;
      }

      arduinoBoard.pinMode(Number(args.PORT), arduinoBoard.MODES.OUTPUT);
      arduinoBoard.digitalWrite(Number(args.PORT), Number(args.LEVEL));
    }
  },
  'getPulse': {
    onRun: async (args, app, device, block) => {
      arduinoBoard.sendOneWireDelay(Number(args.PORT), Number(args.TIME));
    }
  },
  'setPwm': {
    onRun: async (args, app, device, block) => {
      if (isNaN(args.PORT) || isNaN(args.POWER)) {
        return;
      }

      arduinoBoard.pinMode(Number(args.PORT), arduinoBoard.MODES.PWM);
      arduinoBoard.analogWrite(Number(args.PORT), Number(args.POWER));
    }
  },
  'setTone': {
    onRun: async (args, app, device, block) => {
      let port = parseInt(args.PORT);
      let note = parseInt(args.NOTE);
      let beat = parseInt(args.BEAT);
      await engine.ArduinoBuzzer(port, note, beat).runAwait();
    }
  },
  'setServo': {
    onRun: async (args, app, device, block) => {
      if (isNaN(args.PORT) || isNaN(args.ANGLE)) {
        return;
      }

      let port = parseInt(Number(args.PORT));
      let angle = parseInt(Number(args.ANGLE));
      arduinoBoard.pinMode(port, arduinoBoard.MODES.SERVO);
      arduinoBoard.servoWrite(port, angle);
    }
  },
  'suspend': {
    onRun: (args, app, device, block) => {}
  },
  'cancelSuspend': {
    onRun: (args, app, device, block) => {}
  },
  'serialWrite': {
    onRun: (args, app, device, block) => {
      let data = [];
      let sourceData = args.TEXT;

      for (let i = 0; i < sourceData.length; i++) {
        data.push(sourceData.charCodeAt(i));
      }

      arduinoBoard.serialWrite(arduinoBoard.SERIAL_PORT_IDs.HW_SERIAL1, data);
    }
  },
  'getSerialAvailable': {
    onRun: (args, app, device, block) => {}
  },
  'serialRead': {
    onRun: async (args, app, device, block) => {
      return await new Promise(resolve => {
        arduinoBoard.serialRead(arduinoBoard.SERIAL_PORT_IDs.HW_SERIAL1, value => {
          resolve(value);
        });
      });
    }
  },
  'mappingCodesCode': args => {
    let value = args.value != 'None' ? args.value : 0;
    let fromLow = args.fromLow != 'None' ? args.fromLow : 0;
    let fromHigh = args.fromHigh != 'None' ? args.fromHigh : 0;
    let toLow = args.toLow != 'None' ? args.toLow : 0;
    let toHigh = args.toHigh != 'None' ? args.toHigh : 0;
    return `map(${value}, ${fromLow}, ${fromHigh}, ${toLow}, ${toHigh})`;
  },
  'mapping': {
    onRun: (args, app, device, block) => {
      let value = parseInt(args.value) || 0;
      let fromLow = parseInt(args.fromLow) || 0;
      let fromHigh = parseInt(args.fromHigh) || 0;
      let toLow = parseInt(args.toLow) || 0;
      let toHigh = parseInt(args.toHigh) || 0;
      return parseInt((value - fromLow) / (fromHigh - fromLow) * (toHigh - toLow) + toLow) || 0;
    }
  },
  'constraintCodesCode': (args, app, device, block) => {
    let x = args.x != 'None' ? args.x : 0;
    let a = args.a != 'None' ? args.a : 0;
    let b = args.b != 'None' ? args.b : 0;
    return `constrain(${x}, ${a}, ${b})`;
  },
  'constraint': {
    onRun: (args, app, device, block) => {
      let x = Number(args.x) || 0;
      let a = Number(args.a) || 0;
      let b = Number(args.b) || 0;
      let result;

      if (x < a) {
        result = a;
      } else if (x > b) {
        result = b;
      } else {
        result = x;
      }

      if (result.toString().includes('.')) {
        result = result.toFixed(2);
      }

      return result;
    }
  },
  'typeConversionCodesCode': (args, app, device, block) => {
    let num = args.NUMBER;
    let type = args.TYPE;

    if (num == 'None') {
      num = 0;
    }

    switch (type) {
      case 'int':
        return `String(${num}).toInt()`;

      case 'float':
        return `String(${num}).toFloat()`;

      case 'string':
        return `String(${num})`;
    }
  },
  'typeConversion': {
    onRun: (args, app, device, block) => {
      let num = Number(args.NUMBER) || 0;
      let type = args.TYPE;

      switch (type) {
        case 'int':
          return parseInt(num);

        case 'float':
          return Number(num).toFixed(2);

        case 'string':
          return String(num);
      }
    }
  },
  'ASCIICharConversion': {
    onRun: (args, app, device, block) => {
      if (Number(args.NUMBER) < 32 || Number(args.NUMBER) > 126) {
        return '';
      }

      return String.fromCharCode(args.NUMBER);
    }
  },
  'asciiNumConversionCodesCode': (args, app, device, block) => {
    let str = args.STRING;

    if (str == 'None') {
      str = '';
    }

    str = str.replace(/"/g, '').toString() || '';

    if (str != '' && str.charCodeAt(0) >= 32 && str.charCodeAt(0) <= 126) {
      let code = '';
      str = 'String(' + args.STRING + ')[0]';
      code = "toascii(" + str + ")";
      return code;
    } else {
      return '0';
    }
  },
  'ASCIINumConversion': {
    onRun: (args, app, device, block) => {
      let str = args.STRING.toString();

      if (str != '' && str.charCodeAt(0) >= 32 && str.charCodeAt(0) <= 126) {
        return str.charCodeAt(0);
      } else {
        return '0';
      }
    }
  },
  'getULTrasonic': {
    onRun: async (args, app, device, block) => {
      let port1 = parseInt(args.PORT1);
      let port2 = parseInt(args.PORT2);
      await engine.DoubleGPIO(port1, port2).getData();
    }
  },
  'getTimerCodesDeclare': ['double currentTime = 0;', 'double lastTime = 0;', `double getLastTime(){
    	return currentTime = millis()/1000.0 - lastTime;
}`],
  'getTimer': {
    onRun: (args, app, device, block) => {
      return ((new Date().getTime() - lastTime) / 1000).toFixed(3);
    }
  },
  'resetTimerCodesDeclare': ['double currentTime = 0;', 'double lastTime = 0;'],
  'resetTimer': {
    onRun: (args, app, device, block) => {
      lastTime = new Date().getTime();
    }
  },
  'arduino_when_board_launch': {
    onRun: (args, app, device, block) => {},
    onAdd: (app, device, block) => {},
    onRemove: (app, device, block) => {}
  },
  'dataVariableCodesCode': [`get_variable('{VARIABLE}')`, 0]
};
const ExtHandler = {
  onLoad(app, target) {},

  onUnload(app) {},

  onConnect(app, device) {},

  onDisconnect(app, device) {},

  onStopAll(app, device) {},

  beforeChangeUploadMode(app, device) {
    return true;
  },

  beforeChangeDebugMode(app, device) {
    return true;
  },

  afterChangeUploadMode(app, device) {
    return true;
  },

  afterChangeDebugMode(app, device) {
    return true;
  },

  onSelect(app, device) {},

  onUnselect(app, device) {},

  beforeCodeUpload(app, device) {},

  afterCodeUpload(app, device) {},

  onRead(app, device) {}

};
self.rpc.exports = {
  runBlock: function runBlock(opcode, method, deviceId, block, args) {
    var blockHandler = blockHandlers[opcode];

    if (!blockHandler) {
      console.error('cannot find opcode of ' + opcode);
      return null;
    }

    var handle = blockHandler[method];
    let app = __context.app;

    let device = __context.getDevice(deviceId);

    if (method === 'onRun') {
      return handle(args, app, device, block);
    } else {
      return handle(app, device, block);
    }
  },
  runExtension: function runExtension(srcMethod, deviceId) {
    var method = ExtHandler[srcMethod];

    if (!method) {
      console.error('method of ' + srcMethod + ' is no valid');
      return null;
    }

    let app = __context.app;

    if (deviceId) {
      let device = __context.getDevice(deviceId);

      return method(app, device);
    } else {
      return method(app);
    }
  }
};
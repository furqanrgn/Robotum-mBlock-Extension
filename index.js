(function (global, factory) {
  if (typeof define === "function" && define.amd) {
    define(["exports", "https://mblock-expanded.oss-cn-shenzhen.aliyuncs.com/015e089251944dd28644bb5aaf266b15.js"], factory);
  } else if (typeof exports !== "undefined") {
    factory(exports, require("https://mblock-expanded.oss-cn-shenzhen.aliyuncs.com/015e089251944dd28644bb5aaf266b15.js"));
  } else {
    var mod = {
      exports: {}
    };
    factory(mod.exports, global.e089251944dd28644bb5aaf266b15);
    global.unknown = mod.exports;
  }
})(this, function (_exports, _e089251944dd28644bb5aaf266b) {
  "use strict";

  Object.defineProperty(_exports, "__esModule", {
    value: true
  });
  _exports.default = void 0;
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
  let lastTime = 0;
  let arduinoBoard;
  let reportVersionTimeout;
  const disableBlocks = {
    debug: [],
    upload: []
  };
  const mustLoginBlocks = [];

  const triggerBlocksStatus = async (mode, app) => {};

  class ExtImpl {}

  const extTranslationMap = {
    "zh": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "de": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "es": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "fr": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "id": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "ja": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "ja-jph": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "ko": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "pl": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "uk": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "zh-hant": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "nl": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "it": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "hr": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "ru": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "pt": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "fi": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "tr": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "tk": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    },
    "en": {
      "robotum_uno2": "Robotum Uno1",
      "extensionName": "Robotum Uno1",
      "firmwares_version_19314549": "Online Firmware",
      "UPDATE_FIRMWARE": "固件更新",
      "connect_fail_6f3210e6": "Lütfen USB kablosunun mevcut cihaza doğru şekilde bağlı olduğundan emin olun.",
      "connect_fail_bd8c60d6": "Lütfen bağlanacak cihazın açık olduğundan emin olun.",
      "connect_fail_11bb578f": "Şu anda yalnızca aynı anda tek bir cihaza bağlanmayı desteklemektedir. Başka bir bağlı cihaza bağlanmak, mevcut bağlı cihazın bağlantısını otomatik olarak kesecektir.",
      "upload_fail_5dfaedd1": "Lütfen bu cihazın yapı taşlarının veya kodunun veri tiplerinin, parametre tiplerinin ve programlama mantığının program özelliklerine uygun olup olmadığını kontrol edin.\n",
      "upload_fail_b754531f": "Lütfen cihazı doğru şekilde bağlayıp bağlamadığınızı kontrol edin. Cihazı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "firmware_success_14cb65d2": "Daha iyi bir deneyim için cihazınızı yeniden başlatıp tekrar bağlayabilirsiniz.",
      "firmware_fail_ed8cdbfe": "Lütfen cihazınızın doğru şekilde bağlı olup olmadığını kontrol edin. Güncelleme işlemine başlamadan önce cihazınızı yeniden başlatıp tekrar bağlamayı deneyebilirsiniz.",
      "getDigital": "[ICON] Dijital Pin Oku [PORT] ",
      "getAnalog": "[ICON] Analog Pin Oku (A) [PORT] ",
      "SETDIGITAL_LEVEL_0": "Yüksek",
      "SETDIGITAL_LEVEL_1": "Düşük",
      "setDigital": "[ICON] Sayısal Pin [PORT] Durumunu [LEVEL] ",
      "getPulse": "[ICON] Pin [PORT] Darbe Oku (Zaman Aşımı: [TIME])",
      "setPwm": "[ICON] PWM Pin [PORT] Çıkışını [POWER] Yap",
      "SETTONE_NOTE_0": "C2",
      "SETTONE_NOTE_1": "D2",
      "SETTONE_NOTE_2": "E2",
      "SETTONE_NOTE_3": "F2",
      "SETTONE_NOTE_4": "G2",
      "SETTONE_NOTE_5": "A2",
      "SETTONE_NOTE_6": "B2",
      "SETTONE_NOTE_7": "C3",
      "SETTONE_NOTE_8": "D3",
      "SETTONE_NOTE_9": "E3",
      "SETTONE_NOTE_10": "F3",
      "SETTONE_NOTE_11": "G3",
      "SETTONE_NOTE_12": "A3",
      "SETTONE_NOTE_13": "B3",
      "SETTONE_NOTE_14": "C4",
      "SETTONE_NOTE_15": "D4",
      "SETTONE_NOTE_16": "E4",
      "SETTONE_NOTE_17": "F4",
      "SETTONE_NOTE_18": "G4",
      "SETTONE_NOTE_19": "A4",
      "SETTONE_NOTE_20": "B4",
      "SETTONE_NOTE_21": "C5",
      "SETTONE_NOTE_22": "D5",
      "SETTONE_NOTE_23": "E5",
      "SETTONE_NOTE_24": "F5",
      "SETTONE_NOTE_25": "G5",
      "SETTONE_NOTE_26": "A5",
      "SETTONE_NOTE_27": "B5",
      "SETTONE_NOTE_28": "C6",
      "SETTONE_NOTE_29": "D6",
      "SETTONE_NOTE_30": "E6",
      "SETTONE_NOTE_31": "F6",
      "SETTONE_NOTE_32": "G6",
      "SETTONE_NOTE_33": "A6",
      "SETTONE_NOTE_34": "B6",
      "SETTONE_NOTE_35": "C7",
      "SETTONE_NOTE_36": "D7",
      "SETTONE_NOTE_37": "E7",
      "SETTONE_NOTE_38": "F7",
      "SETTONE_NOTE_39": "G7",
      "SETTONE_NOTE_40": "A7",
      "SETTONE_NOTE_41": "B7",
      "SETTONE_NOTE_42": "C8",
      "setTone": "[ICON] Pin [PORT] [NOTE] Notasını [BEAT] Vuruş Çal",
      "setServo": "[ICON] Servo Pin [PORT] Açısını [ANGLE] Derece Yap",
      "SUSPEND_PORT_0": "2",
      "SUSPEND_PORT_1": "3",
      "SUSPEND_MODE_0": "Yükselen",
      "SUSPEND_MODE_1": "Düşen",
      "SUSPEND_MODE_2": "Değişim",
      "SUSPEND_MODE_3": "Düşük",
      "suspend": "[ICON] Kesme Pini [PORT] Modu [MODE] Olduğunda Çalıştır",
      "cancelSuspend": "[ICON] Kesme Pini [PORT] İptal Et",
      "CATEGORY_PIN": "Pin",
      "serialWrite": "[ICON] Seri Porta [TEXT] Yaz ",
      "getSerialAvailable": "[ICON] Seri Porttaki Okunabilir Bayt Sayısı",
      "serialRead": "[ICON] Seri Porttan Bayt Oku",
      "CATEGORY_SERIALPORT": "Seri Port",
      "mapping": "[ICON] [value] Değerini ( [fromLow], [fromHigh] ) Aralığından ( [toLow], [toHigh] ) Aralığına Oranla",
      "constraint": "[ICON] [x] Değerini ( [a], [b] ) Aralığında Sınırla",
      "TYPECONVERSION_TYPE_0": "Tam Sayı",
      "TYPECONVERSION_TYPE_1": "Ondalık Sayı",
      "TYPECONVERSION_TYPE_2": "Metin",
      "typeConversion": "[ICON] [NUMBER] Sayısını [TYPE] Olarak Çevir",
      "ASCIICharConversion": "[ICON] [NUMBER] Sayısını ASCII Karakterine Çevir",
      "ASCIINumConversion": "[ICON] [STRING] Karakterini ASCII Sayısına Çevir",
      "CATEGORY_DATA": "Veri",
      "getULTrasonic": "[ICON]  Ultrasonik Sensör Trig Pini [number_2] Echo Pini [number_3] Mesafesi",
      "getTimer": "[ICON] Zamanlayıcı",
      "resetTimer": "[ICON] Zamanlayıcıyı Sıfırla",
      "CATEGORY_SENSOR": "Sensör",
      "arduino_when_board_launch": "Arduino Başladığında"
    }
  };

  const robotumUno2UploadMiddlewarePinMode = (app, device, code, params, logH, progessH) => {
    code = code.replace(/void setup\(\) \{[\s\S]*?\}/, function (str) {
      let arr = str.split('\n');
      let result = [];
      arr.forEach(item => {
        if (item.indexOf('pinMode') > -1) {
          if (result.indexOf(item) == -1) {
            result.push(item);
          }
        } else {
          result.push(item);
        }
      });
      return result.join('\n');
    });
    return code;
  };

  const codeSnippets = {
    arduinoc: {}
  };
  const extGenerators = [{
    lang: 'arduinoc',
    template: `// generated by mBlock5 for <your product>
// codes make you happy

//( include //)
#include <Arduino.h>
//( lib //)

//({
    this.$ALL_VARIABLES.length==0?'':this.$ALL_VARIABLES.map(v=>"float "+v+" = 0;").join('\\n')
}//)

//( declare //)


void _delay(float seconds) {
  long endTime = millis() + seconds * 1000;
  while(millis() < endTime) _loop();
}

//(
void setup() {
  //( setup //)
  //( code //)
}
//)

void _loop() {
  //( _loop //)
}

void loop() {
  _loop();
}`,
    splitor: {
      frame: {
        left: "//(",
        right: "//)"
      },
      expression: {
        left: "/*{",
        right: "}*/"
      }
    },
    reducers: [{
      name: 'include',
      reduce: codes => {
        let codes1 = [];

        for (let code of codes) {
          let codeStr = '';

          if (typeof code === 'string') {
            codeStr = code;
          } else if (typeof code === 'function') {
            codeStr = code();
          }

          if (codes1.indexOf(codeStr) === -1) {
            codes1.push(codeStr);
          }
        }

        if (codes1.length === 0) {
          return undefined;
        }

        return codes1.map(code => {
          return '#include ' + code;
        }).join('\n') + '\n';
      }
    }]
  }];
  const extSources = {
    arduino: []
  };
  const extFacePanels = {};
  const ExtHandler = {
    onLoad: function onLoad(app, target) {
      const that = this;

      if (!that.__workerSetupInstance) {
        that.__workerSetupInstance = that.workerSetup({
          app
        }).then(() => {
          that.worker.remote.runExtension('onLoad', target.id);
        });
      }
    },
    onUnload: function onUnload(app) {
      this.__workerSetupInstance = null;
      this.worker.remote.runExtension('onUnload');
      this.worker.dispose();
    },
    onConnect: function onConnect(app, device) {
      this.worker.remote.runExtension('onConnect', device.id);
    },
    onDisconnect: function onDisconnect(app, device) {
      this.worker.remote.runExtension('onDisconnect', device.id);
    },
    onStopAll: function onStopAll(app, device) {
      this.worker.remote.runExtension('onStopAll', device.id);
    },
    beforeChangeUploadMode: function beforeChangeUploadMode(app, device) {
      return this.worker.remote.runExtension('beforeChangeUploadMode', device.id);
    },
    beforeChangeDebugMode: function beforeChangeDebugMode(app, device) {
      return this.worker.remote.runExtension('beforeChangeDebugMode', device.id);
    },
    afterChangeUploadMode: function afterChangeUploadMode(app, device) {
      this.worker.remote.runExtension('afterChangeUploadMode', device.id);
    },
    afterChangeDebugMode: function afterChangeDebugMode(app, device) {
      this.worker.remote.runExtension('afterChangeDebugMode', device.id);
    },
    onSelect: function onSelect(app, device) {
      if (!this.worker) {
        setTimeout(() => {
          this.onSelect(app, device);
        }, 200);
        return;
      }

      this.worker.remote.runExtension('onSelect', device.id);
    },
    onUnselect: function onUnselect(app, device) {
      this.worker.remote.runExtension('onUnselect', device.id);
    },
    beforeCodeUpload: function beforeCodeUpload(app, device) {
      this.worker.remote.runExtension('beforeCodeUpload', device.id);
    },
    afterCodeUpload: function afterCodeUpload(app, device) {
      this.worker.remote.runExtension('afterCodeUpload', device.id);
    },
    onRead: function onRead(app, device) {
      this.worker.remote.runExtension('onRead', device.id);
    },
    beforeFirmwareUpdate: function beforeFirmwareUpdate(app, device) {
      this.worker.remote.runExtension('beforeFirmwareUpdate', device.id);
    },
    afterFirmwareUpdate: function afterFirmwareUpdate(app, device) {
      this.worker.remote.runExtension('afterFirmwareUpdate', device.id);
    }
  };

  class ExtRobotumUno2 {
    constructor() {
      this.checkFirmwareInForce = typeof checkFirmwareInForce !== 'undefined' ? checkFirmwareInForce : false;
      const handlerProxyUrl = window.MbApi.getExtResPath('robotum_uno2/handlerProxy.js', 'robotum_uno2');
      const that = this;

      that.workerSetup = async function (exports) {
        that.worker = await window.__web_worker_rpc.create(handlerProxyUrl, exports).then(worker => {
          worker.CONFIG.TIMEOUT = 42000;
          worker.CONFIG.HEARTBEAT = 4200;

          worker.onFail = () => {
            that.worker = null;
            that.workerSetup(exports);
            const app = exports.app;

            if (app) {
              app.workspace.resetEvents();
            }
          };

          return worker;
        });
      };

      this.funcs = {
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
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('getDigital', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'getAnalog': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('getAnalog', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'setDigital': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('setDigital', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'getPulse': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('getPulse', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'setPwm': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('setPwm', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'setTone': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('setTone', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'setServo': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('setServo', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'suspend': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('suspend', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'cancelSuspend': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('cancelSuspend', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'serialWrite': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('serialWrite', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'getSerialAvailable': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('getSerialAvailable', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'serialRead': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('serialRead', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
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
            return this.worker.remote.runBlock('mapping', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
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
            return this.worker.remote.runBlock('constraint', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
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
            return this.worker.remote.runBlock('typeConversion', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'ASCIICharConversion': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('ASCIICharConversion', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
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
            return this.worker.remote.runBlock('ASCIINumConversion', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'getULTrasonic': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('getULTrasonic', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'getTimerCodesDeclare': ['double currentTime = 0;', 'double lastTime = 0;', `double getLastTime(){
    	return currentTime = millis()/1000.0 - lastTime;
}`],
        'getTimer': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('getTimer', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'resetTimerCodesDeclare': ['double currentTime = 0;', 'double lastTime = 0;'],
        'resetTimer': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('resetTimer', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          }
        },
        'arduino_when_board_launch': {
          onRun: (args, app, device, block) => {
            return this.worker.remote.runBlock('arduino_when_board_launch', 'onRun', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            }, Object.assign({}, args));
          },
          onAdd: (app, device, block) => {
            this.worker.remote.runBlock('arduino_when_board_launch', 'onAdd', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            });
          },
          onRemove: (app, device, block) => {
            this.worker.remote.runBlock('arduino_when_board_launch', 'onRemove', device.id, {
              id: block.id,
              opcode: block.opcode,
              arguments: block.arguments
            });
          }
        },
        'dataVariableCodesCode': [`get_variable('{VARIABLE}')`, 0]
      };
    }

    getInfo() {
      return {
        "id": "robotum_uno2",
        "targets": {
          "device": true,
          "name": "robotum_uno2",
          "icon": window.MbApi.getExtResPath('robotum_uno2/imgs/d6c8cad5_1650316777144.jpg', 'robotum_uno2'),
          "enableCode": true,
          "enableUpload": ["serialport"],
          "enableOnline": ["serialport"],
          "shouldConnect": ["serialport"],
          "defaultOnline": false,
          "options": {
            "connect": {
              "serialport": {
                "helpLink": "",
                "tips": {
                  "fail": ["robotum_uno2.connect_fail_6f3210e6", "robotum_uno2.connect_fail_bd8c60d6", "robotum_uno2.connect_fail_11bb578f"]
                },
                "baudRate": "115200",
                "vendorId": "0x2A03",
                "manufacturer": ""
              },
              "ble": {
                "helpLink": "",
                "tips": {
                  "success": [],
                  "fail": []
                },
                "channel": "1",
                "manufacturer": "arduino"
              },
              "hid": {
                "helpLink": "",
                "tips": {
                  "success": [],
                  "fail": []
                }
              },
              "wifi": {
                "helpLink": "",
                "tips": {
                  "success": [],
                  "fail": []
                }
              },
              "24g": {
                "helpLink": "",
                "tips": {
                  "success": [],
                  "fail": []
                }
              }
            },
            "upload": {
              "helpLink": "",
              "tips": {
                "fail": ["robotum_uno2.upload_fail_5dfaedd1", "robotum_uno2.upload_fail_b754531f"]
              },
              "middlewares": [{
                "name": "pinMode",
                "func": robotumUno2UploadMiddlewarePinMode
              }, {
                "name": "arduino",
                "params": {
                  "sources": extSources.arduino
                }
              }],
              "driver": {
                "name": "stk500v1"
              }
            },
            "firmware": {
              "helpLink": "",
              "tips": {
                "success": ["robotum_uno2.firmware_success_14cb65d2"],
                "fail": ["robotum_uno2.firmware_fail_ed8cdbfe"]
              },
              "driver": {
                "name": "stk500v1"
              }
            }
          },
          "firmware": [{
            "id": "19314549",
            "name": "robotum_uno2.firmwares_version_19314549",
            "version": "2.5.1",
            "isDefault": false,
            "url": {
              "name": "7ec34a1121db4a929b8d2c327710ca54.hex",
              "url": window.MbApi.getExtResPath('robotum_uno2/res/d86ffcac_7ec34a1121db4a929b8d2c327710ca54.hex', 'robotum_uno2')
            }
          }],
          "settings": [{
            "text": "robotum_uno2.UPDATE_FIRMWARE",
            "handle": this.funcs.firmwareSettingHandle
          }],
          "categoriesOrder": ["CATEGORY_PIN", "CATEGORY_SERIALPORT", "CATEGORY_DATA", "CATEGORY_SENSOR", "events", "control", "operators", "data", "myBlocks"]
        },
        "codeTypes": ["arduinoc"],
        "version": "0.0.1",
        "platform": ["mblockpc", "mblockweb"],
        "categories": [{
          "name": "CATEGORY_PIN",
          "colors": ["#0079FF", "#006DE6", "#0061CC"],
          "menuIconURI": "",
          "blockIcon": null,
          "blocks": [{
            "opcode": "getDigital",
            "blockType": "boolean",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 12,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/643e0a6d_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "PORT": {
                "type": "number",
                "defaultValue": 9
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `digitalRead(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/)`,
                "sections": {
                  "setup": `pinMode(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,INPUT);`
                }
              }
            },
            "handler": this.funcs.getDigital
          }, {
            "opcode": "getAnalog",
            "blockType": "number",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 36,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/7ab3a931_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "PORT": {
                "type": "number",
                "defaultValue": 0
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `analogRead(A0+/*{{this.PORT === 'None' ? 0 : this.PORT}}*/)`,
                "sections": {
                  "setup": `pinMode(A0+/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,INPUT);`
                }
              }
            },
            "handler": this.funcs.getAnalog
          }, {
            "opcode": "setDigital",
            "blockType": "command",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 12,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/cafb9413_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "PORT": {
                "type": "number",
                "defaultValue": 9
              },
              "LEVEL": {
                "type": "fieldMenu",
                "defaultValue": "1",
                "menu": "SETDIGITAL_LEVEL"
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `digitalWrite(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,/*{{this.LEVEL === 'None' ? 0 : this.LEVEL}}*/);`,
                "sections": {
                  "setup": `pinMode(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,OUTPUT);`
                }
              }
            },
            "handler": this.funcs.setDigital
          }, {
            "opcode": "getPulse",
            "blockType": "number",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 36,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/eb0beb87_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "PORT": {
                "type": "number",
                "defaultValue": 13
              },
              "TIME": {
                "type": "number",
                "defaultValue": 20000
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `pulseIn(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,HIGH,/*{{this.TIME === 'None' ? 0 : this.TIME}}*/)`,
                "sections": {
                  "setup": `pinMode(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,INPUT);`
                }
              }
            },
            "handler": this.funcs.getPulse
          }, {
            "opcode": "setPwm",
            "blockType": "command",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 36,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/3da2a2f9_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "PORT": {
                "type": "number",
                "defaultValue": 5
              },
              "POWER": {
                "type": "number",
                "defaultValue": 0
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `analogWrite(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,/*{{this.POWER === 'None' ? 0 : this.POWER}}*/);`,
                "sections": {
                  "setup": `pinMode(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,OUTPUT);`
                }
              }
            },
            "handler": this.funcs.setPwm
          }, {
            "opcode": "setTone",
            "blockType": "command",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 36,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/fa0cae3b_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "PORT": {
                "type": "number",
                "defaultValue": 9
              },
              "NOTE": {
                "type": "fieldMenu",
                "defaultValue": "262",
                "menu": "SETTONE_NOTE"
              },
              "BEAT": {
                "type": "number",
                "defaultValue": 0.25
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `tone(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,/*{NOTE}*/,/*{{this.BEAT === 'None' ? 0 : this.BEAT}}*/*1000);\r\ndelay(/*{{this.BEAT === 'None' ? 0 : this.BEAT}}*/*1000);`,
                "sections": {
                  "setup": `pinMode(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,OUTPUT);`
                }
              }
            },
            "handler": this.funcs.setTone
          }, {
            "opcode": "setServo",
            "blockType": "command",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 36,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/03b9e7b2_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "PORT": {
                "type": "number",
                "defaultValue": 9
              },
              "ANGLE": {
                "type": "number",
                "defaultValue": 90
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `servo_/*{{this.PORT === 'None' ? 0 : this.PORT}}*/.write(/*{{this.ANGLE === 'None' ? 0 : this.ANGLE}}*/);`,
                "sections": {
                  "lib": `#include <Servo.h>`,
                  "declare": `Servo servo_/*{{this.PORT === 'None' ? 0 : this.PORT}}*/;`,
                  "setup": `servo_/*{{this.PORT === 'None' ? 0 : this.PORT}}*/.attach(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/);`
                }
              }
            },
            "handler": this.funcs.setServo
          }, {
            "opcode": "suspend",
            "blockType": "conditional",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 12,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/195eda59_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "PORT": {
                "type": "fieldMenu",
                "defaultValue": "2",
                "menu": "SUSPEND_PORT"
              },
              "MODE": {
                "type": "fieldMenu",
                "defaultValue": "RISING",
                "menu": "SUSPEND_MODE"
              }
            },
            "branchCount": 1,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `attachInterrupt(digitalPinToInterrupt(/*{PORT}*/), ISR_/*{MODE}*/_/*{PORT}*/_/*{$INDEX}*/, /*{MODE}*/);`,
                "sections": {
                  "declare": `void ISR_/*{MODE}*/_/*{PORT}*/_/*{$INDEX}*/() {\r\n    /*{$BRANCH1}*/\r\n}`,
                  "setup": `pinMode(/*{PORT}*/, INPUT);`
                }
              }
            },
            "handler": this.funcs.suspend
          }, {
            "opcode": "cancelSuspend",
            "blockType": "command",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 36,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/78e012f3_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "PORT": {
                "type": "fieldMenu",
                "defaultValue": "2",
                "menu": "SUSPEND_PORT"
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `detachInterrupt(digitalPinToInterrupt(/*{PORT}*/));`,
                "sections": {
                  "setup": `pinMode(/*{PORT}*/, INPUT);`
                }
              }
            },
            "handler": this.funcs.cancelSuspend
          }],
          "menus": {
            "SETDIGITAL_LEVEL": [{
              "text": "SETDIGITAL_LEVEL_0",
              "value": "1"
            }, {
              "text": "SETDIGITAL_LEVEL_1",
              "value": "0"
            }],
            "SETTONE_NOTE": [{
              "text": "SETTONE_NOTE_0",
              "value": "65"
            }, {
              "text": "SETTONE_NOTE_1",
              "value": "73"
            }, {
              "text": "SETTONE_NOTE_2",
              "value": "82"
            }, {
              "text": "SETTONE_NOTE_3",
              "value": "87"
            }, {
              "text": "SETTONE_NOTE_4",
              "value": "98"
            }, {
              "text": "SETTONE_NOTE_5",
              "value": "110"
            }, {
              "text": "SETTONE_NOTE_6",
              "value": "123"
            }, {
              "text": "SETTONE_NOTE_7",
              "value": "131"
            }, {
              "text": "SETTONE_NOTE_8",
              "value": "147"
            }, {
              "text": "SETTONE_NOTE_9",
              "value": "165"
            }, {
              "text": "SETTONE_NOTE_10",
              "value": "175"
            }, {
              "text": "SETTONE_NOTE_11",
              "value": "196"
            }, {
              "text": "SETTONE_NOTE_12",
              "value": "220"
            }, {
              "text": "SETTONE_NOTE_13",
              "value": "247"
            }, {
              "text": "SETTONE_NOTE_14",
              "value": "262"
            }, {
              "text": "SETTONE_NOTE_15",
              "value": "294"
            }, {
              "text": "SETTONE_NOTE_16",
              "value": "330"
            }, {
              "text": "SETTONE_NOTE_17",
              "value": "349"
            }, {
              "text": "SETTONE_NOTE_18",
              "value": "392"
            }, {
              "text": "SETTONE_NOTE_19",
              "value": "440"
            }, {
              "text": "SETTONE_NOTE_20",
              "value": "494"
            }, {
              "text": "SETTONE_NOTE_21",
              "value": "523"
            }, {
              "text": "SETTONE_NOTE_22",
              "value": "587"
            }, {
              "text": "SETTONE_NOTE_23",
              "value": "659"
            }, {
              "text": "SETTONE_NOTE_24",
              "value": "698"
            }, {
              "text": "SETTONE_NOTE_25",
              "value": "784"
            }, {
              "text": "SETTONE_NOTE_26",
              "value": "880"
            }, {
              "text": "SETTONE_NOTE_27",
              "value": "988"
            }, {
              "text": "SETTONE_NOTE_28",
              "value": "1047"
            }, {
              "text": "SETTONE_NOTE_29",
              "value": "1175"
            }, {
              "text": "SETTONE_NOTE_30",
              "value": "1319"
            }, {
              "text": "SETTONE_NOTE_31",
              "value": "1397"
            }, {
              "text": "SETTONE_NOTE_32",
              "value": "1568"
            }, {
              "text": "SETTONE_NOTE_33",
              "value": "1760"
            }, {
              "text": "SETTONE_NOTE_34",
              "value": "1976"
            }, {
              "text": "SETTONE_NOTE_35",
              "value": "2093"
            }, {
              "text": "SETTONE_NOTE_36",
              "value": "2349"
            }, {
              "text": "SETTONE_NOTE_37",
              "value": "2637"
            }, {
              "text": "SETTONE_NOTE_38",
              "value": "2794"
            }, {
              "text": "SETTONE_NOTE_39",
              "value": "3136"
            }, {
              "text": "SETTONE_NOTE_40",
              "value": "3520"
            }, {
              "text": "SETTONE_NOTE_41",
              "value": "3951"
            }, {
              "text": "SETTONE_NOTE_42",
              "value": "4186"
            }],
            "SUSPEND_PORT": [{
              "text": "SUSPEND_PORT_0",
              "value": "2"
            }, {
              "text": "SUSPEND_PORT_1",
              "value": "3"
            }],
            "SUSPEND_MODE": [{
              "text": "SUSPEND_MODE_0",
              "value": "RISING"
            }, {
              "text": "SUSPEND_MODE_1",
              "value": "FALLING"
            }, {
              "text": "SUSPEND_MODE_2",
              "value": "CHANGE"
            }, {
              "text": "SUSPEND_MODE_3",
              "value": "LOW"
            }]
          }
        }, {
          "name": "CATEGORY_SERIALPORT",
          "colors": ["#7ED321", "#71BE1E", "#65A91A"],
          "menuIconURI": "",
          "blockIcon": null,
          "blocks": [{
            "opcode": "serialWrite",
            "blockType": "command",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 12,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/e21c661d_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "TEXT": {
                "type": "string",
                "defaultValue": "hello"
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `Serial.println(/*{TEXT}*/);`,
                "sections": {
                  "setup": `Serial.begin(115200);`
                }
              }
            },
            "handler": this.funcs.serialWrite
          }, {
            "opcode": "getSerialAvailable",
            "blockType": "number",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 12,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/e7408e4d_robotumbeyazlogokucuk.png', 'robotum_uno2')
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `Serial.available()`,
                "sections": {
                  "setup": `Serial.begin(115200);`
                }
              }
            },
            "handler": this.funcs.getSerialAvailable
          }, {
            "opcode": "serialRead",
            "blockType": "string",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 36,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/ad8f512a_robotumbeyazlogokucuk.png', 'robotum_uno2')
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `Serial.read()`,
                "sections": {
                  "setup": `Serial.begin(115200);`
                }
              }
            },
            "handler": this.funcs.serialRead
          }],
          "menus": {}
        }, {
          "name": "CATEGORY_DATA",
          "colors": ["#AB47BC", "#9B3EAB", "#8A3798"],
          "menuIconURI": "",
          "blockIcon": null,
          "blocks": [{
            "opcode": "mapping",
            "blockType": "number",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 12,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/cdfa637e_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "value": {
                "type": "number",
                "defaultValue": 50
              },
              "fromLow": {
                "type": "number",
                "defaultValue": 1
              },
              "fromHigh": {
                "type": "number",
                "defaultValue": 100
              },
              "toLow": {
                "type": "number",
                "defaultValue": 1
              },
              "toHigh": {
                "type": "number",
                "defaultValue": 1000
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": this.funcs.mappingCodesCode
              }
            },
            "handler": this.funcs.mapping
          }, {
            "opcode": "constraint",
            "blockType": "command",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 36,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/5e0effe5_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "x": {
                "type": "number",
                "defaultValue": 50
              },
              "a": {
                "type": "number",
                "defaultValue": 1
              },
              "b": {
                "type": "number",
                "defaultValue": 100
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": this.funcs.constraintCodesCode
              }
            },
            "handler": this.funcs.constraint
          }, {
            "opcode": "typeConversion",
            "blockType": "number",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 12,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/3dc9acf9_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "NUMBER": {
                "type": "number",
                "defaultValue": 123
              },
              "TYPE": {
                "type": "fieldMenu",
                "defaultValue": "int",
                "menu": "TYPECONVERSION_TYPE"
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": this.funcs.typeConversionCodesCode
              }
            },
            "handler": this.funcs.typeConversion
          }, {
            "opcode": "ASCIICharConversion",
            "blockType": "string",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 12,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/65fc438f_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "NUMBER": {
                "type": "number",
                "defaultValue": 97
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": "/*{{\r\n    (function(num) {\r\n        let code = '';\r\n        if(num=='None'){\r\n            num = 0;\r\n        }\r\n        code = \"String(char(\" + num + \"))\";\r\n        return code;\r\n    })(this.NUMBER)\r\n}}*/"
              }
            },
            "handler": this.funcs.ASCIICharConversion
          }, {
            "opcode": "ASCIINumConversion",
            "blockType": "number",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 12,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/ecd1429a_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "STRING": {
                "type": "string",
                "defaultValue": "a"
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": this.funcs.asciiNumConversionCodesCode
              }
            },
            "handler": this.funcs.ASCIINumConversion
          }],
          "menus": {
            "TYPECONVERSION_TYPE": [{
              "text": "TYPECONVERSION_TYPE_0",
              "value": "int"
            }, {
              "text": "TYPECONVERSION_TYPE_1",
              "value": "float"
            }, {
              "text": "TYPECONVERSION_TYPE_2",
              "value": "string"
            }]
          }
        }, {
          "name": "CATEGORY_SENSOR",
          "colors": ["#42CCFF", "#22C3FF", "#02BBFF"],
          "menuIconURI": "",
          "blockIcon": null,
          "blocks": [{
            "opcode": "getULTrasonic",
            "blockType": "number",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 36,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/6f1a5d1b_robotumbeyazlogokucuk.png', 'robotum_uno2')
              },
              "number_2": {
                "type": "number",
                "defaultValue": 1
              },
              "number_3": {
                "type": "number",
                "defaultValue": 1
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `getDistance(/*{{this.PORT1 === 'None' ? 0 : this.PORT1}}*/,/*{{this.PORT2 === 'None' ? 0 : this.PORT2}}*/)`,
                "sections": {
                  "declare": `float getDistance(int trig,int echo){\r\n    pinMode(trig,OUTPUT);\r\n    digitalWrite(trig,LOW);\r\n    delayMicroseconds(2);\r\n    digitalWrite(trig,HIGH);\r\n    delayMicroseconds(10);\r\n    digitalWrite(trig,LOW);\r\n    pinMode(echo, INPUT);\r\n    return pulseIn(echo,HIGH,30000)/58.0;\r\n}`
                }
              }
            },
            "handler": this.funcs.getULTrasonic
          }, {
            "opcode": "getTimer",
            "blockType": "number",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 12,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/d188c4a4_robotumbeyazlogokucuk.png', 'robotum_uno2')
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `getLastTime()`,
                "sections": {
                  "declare": this.funcs.getTimerCodesDeclare
                }
              }
            },
            "handler": this.funcs.getTimer
          }, {
            "opcode": "resetTimer",
            "blockType": "command",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 12,
            "arguments": {
              "ICON": {
                "type": "image",
                "width": 28,
                "height": 26,
                "src": window.MbApi.getExtResPath('robotum_uno2/imgs/4260b29e_robotumbeyazlogokucuk.png', 'robotum_uno2')
              }
            },
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `lastTime = millis()/1000.0;`,
                "sections": {
                  "declare": this.funcs.resetTimerCodesDeclare
                }
              }
            },
            "handler": this.funcs.resetTimer
          }],
          "menus": {}
        }, {
          "name": "events",
          "colors": ["#FFBF00", "#E6AC00", "#CC9900"],
          "menuIconURI": "",
          "blockIcon": null,
          "blocks": [{
            "opcode": "arduino_when_board_launch",
            "blockType": "hat",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 36,
            "arguments": {},
            "branchCount": 0,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": "/*{$BRANCH}*/",
                "sections": {
                  "lib": `#include <Arduino.h>\r\n#include <Wire.h>\r\n#include <SoftwareSerial.h>\r`
                }
              }
            },
            "handler": this.funcs.arduino_when_board_launch
          }],
          "menus": {}
        }, {
          "name": "control",
          "colors": ["#FFAB19", "#FCA000", "#E08E00"],
          "menuIconURI": "",
          "blockIcon": null,
          "blocks": [{
            "opcode": "control_forever",
            "blockType": "conditional",
            "checkboxInFlyout": false,
            "hidden": false,
            "gap": 12,
            "arguments": {},
            "branchCount": 1,
            "platform": ["mblockpc", "mblockweb"],
            "codes": {
              "arduinoc": {
                "code": `/*{{'while(1) {'}}*/\r\n    /*{$BRANCH1}*/\r\n    _loop();\r\n}`
              }
            }
          }],
          "menus": {}
        }, {
          "name": "operators",
          "colors": ["#59C059", "#46B746", "#3EA33E"],
          "menuIconURI": "",
          "blockIcon": null,
          "blocks": [],
          "menus": {}
        }, {
          "name": "data",
          "colors": ["#FF8C1A", "#FD7E00", "#E17000"],
          "menuIconURI": "",
          "blockIcon": null,
          "blocks": [{
            "opcode": "data_variable",
            "blockType": "number",
            "checkboxInFlyout": true,
            "gap": 12,
            "arguments": {
              "VARIABLE": {
                "type": "fieldVariable",
                "defaultValue": "",
                "menu": "DATA_VARIABLE_VARIABLE"
              }
            },
            "branchCount": 0,
            "codes": {
              "python": {
                "code": this.funcs.dataVariableCodesCode
              }
            }
          }, {
            "opcode": "data_setvariableto",
            "blockType": "command",
            "checkboxInFlyout": false,
            "gap": 12,
            "arguments": {
              "VARIABLE": {
                "type": "fieldVariable",
                "defaultValue": "",
                "menu": "DATA_VARIABLE_VARIABLE"
              },
              "VALUE": {
                "type": "number",
                "defaultValue": 0
              }
            },
            "branchCount": 0,
            "codes": {
              "python": {
                "code": `set_variable('{VARIABLE}', {VALUE})`
              }
            }
          }, {
            "opcode": "data_changevariableby",
            "blockType": "command",
            "checkboxInFlyout": false,
            "gap": 12,
            "arguments": {
              "VARIABLE": {
                "type": "fieldVariable",
                "defaultValue": "",
                "menu": "DATA_VARIABLE_VARIABLE"
              },
              "VALUE": {
                "type": "number",
                "defaultValue": 1
              }
            },
            "branchCount": 0,
            "codes": {
              "python": {
                "code": `set_variable('{VARIABLE}', get_variable('{VARIABLE}') + {VALUE})`
              }
            }
          }],
          "menus": {
            "DATA_VARIABLE_VARIABLE": [{
              "text": "DATA_VARIABLE_VARIABLE_0",
              "value": ""
            }]
          }
        }, {
          "name": "myBlocks",
          "colors": ["#FF6680", "#FF4262", "#FF1F45"],
          "menuIconURI": "",
          "blockIcon": null,
          "blocks": [],
          "menus": {}
        }],
        "generators": extGenerators,
        "translationMap": extTranslationMap,
        "snippets": codeSnippets,
        "excludeBlocks": [],
        "generatorStartBlocks": ["arduino_when_board_launch"],
        "feature": ["worker"],
        "mustLoginBlocks": [],
        "disabledOffline": [],
        "disabledOnline": []
      };
    }

    getHandler() {
      if (typeof ExtHandler === 'object') {
        return ExtHandler;
      } else if (typeof ExtHandler === 'function') {
        return new ExtHandler();
      }
    }

  }

  var _default = ExtRobotumUno2;
  _exports.default = _default;
});
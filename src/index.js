import cates from './cates';
import extTranslationMap from './langs';
import codeSnippets from './snippets';
import extGenerators from './generators';
import arduinoSources from './arduinosources';
import facepanels from './facepanels';
import extHandler from './exthandler';

const extSources = {
    arduino: arduinoSources
};

const robotumUno2UploadMiddlewarePinMode =
    /**
     * Custom Upload Middleware
     * 
     * @param {AppContext} app
     * @param {DeviceContext} device
     * @param {String} code
     * @param {Object} params
     * @param {Function} logH
     * @param {Function} progessH
     */
    (app, device, code, params, logH, progessH) => {
        // process code here
        code = code.replace(/void setup\(\) \{[\s\S]*?\}/, function(str) {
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
            })
            return result.join('\n');
        })
        return code;
    };


! function(global) {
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
            module.exports = runtime
        }
        return
    }
    runtime = global.regeneratorRuntime = inModule ? module.exports || {} : {};

    function wrap(innerFn, outerFn, self, tryLocsList) {
        var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator;
        var generator = Object.create(protoGenerator.prototype);
        var context = new Context(tryLocsList || []);
        generator._invoke = makeInvokeMethod(innerFn, self, context);
        return generator
    }
    runtime.wrap = wrap;

    function tryCatch(fn, obj, arg) {
        try {
            return {
                type: "normal",
                arg: fn.call(obj, arg)
            }
        } catch (err) {
            return {
                type: "throw",
                arg: err
            }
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
    IteratorPrototype[iteratorSymbol] = function() {
        return this
    };
    var getProto = Object.getPrototypeOf;
    var NativeIteratorPrototype = getProto && getProto(getProto(values([])));
    if (NativeIteratorPrototype && NativeIteratorPrototype !== Op && hasOwn.call(NativeIteratorPrototype, iteratorSymbol)) {
        IteratorPrototype = NativeIteratorPrototype
    }
    var Gp = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(IteratorPrototype);
    GeneratorFunction.prototype = Gp.constructor = GeneratorFunctionPrototype;
    GeneratorFunctionPrototype.constructor = GeneratorFunction;
    GeneratorFunctionPrototype[toStringTagSymbol] = GeneratorFunction.displayName = "GeneratorFunction";

    function defineIteratorMethods(prototype) {
        ["next", "throw", "return"].forEach(function(method) {
            prototype[method] = function(arg) {
                return this._invoke(method, arg)
            }
        })
    }
    runtime.isGeneratorFunction = function(genFun) {
        var ctor = typeof genFun === "function" && genFun.constructor;
        return ctor ? ctor === GeneratorFunction || (ctor.displayName || ctor.name) === "GeneratorFunction" : false
    };
    runtime.mark = function(genFun) {
        if (Object.setPrototypeOf) {
            Object.setPrototypeOf(genFun, GeneratorFunctionPrototype)
        } else {
            genFun.__proto__ = GeneratorFunctionPrototype;
            if (!(toStringTagSymbol in genFun)) {
                genFun[toStringTagSymbol] = "GeneratorFunction"
            }
        }
        genFun.prototype = Object.create(Gp);
        return genFun
    };
    runtime.awrap = function(arg) {
        return {
            __await: arg
        }
    };

    function AsyncIterator(generator) {
        function invoke(method, arg, resolve, reject) {
            var record = tryCatch(generator[method], generator, arg);
            if (record.type === "throw") {
                reject(record.arg)
            } else {
                var result = record.arg;
                var value = result.value;
                if (value && typeof value === "object" && hasOwn.call(value, "__await")) {
                    return Promise.resolve(value.__await).then(function(value) {
                        invoke("next", value, resolve, reject)
                    }, function(err) {
                        invoke("throw", err, resolve, reject)
                    })
                }
                return Promise.resolve(value).then(function(unwrapped) {
                    result.value = unwrapped;
                    resolve(result)
                }, function(error) {
                    return invoke("throw", error, resolve, reject)
                })
            }
        }
        var previousPromise;

        function enqueue(method, arg) {
            function callInvokeWithMethodAndArg() {
                return new Promise(function(resolve, reject) {
                    invoke(method, arg, resolve, reject)
                })
            }
            return previousPromise = previousPromise ? previousPromise.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg()
        }
        this._invoke = enqueue
    }
    defineIteratorMethods(AsyncIterator.prototype);
    AsyncIterator.prototype[asyncIteratorSymbol] = function() {
        return this
    };
    runtime.AsyncIterator = AsyncIterator;
    runtime.async = function(innerFn, outerFn, self, tryLocsList) {
        var iter = new AsyncIterator(wrap(innerFn, outerFn, self, tryLocsList));
        return runtime.isGeneratorFunction(outerFn) ? iter : iter.next().then(function(result) {
            return result.done ? result.value : iter.next()
        })
    };

    function makeInvokeMethod(innerFn, self, context) {
        var state = GenStateSuspendedStart;
        return function invoke(method, arg) {
            if (state === GenStateExecuting) {
                throw new Error("Generator is already running")
            }
            if (state === GenStateCompleted) {
                if (method === "throw") {
                    throw arg
                }
                return doneResult()
            }
            context.method = method;
            context.arg = arg;
            while (true) {
                var delegate = context.delegate;
                if (delegate) {
                    var delegateResult = maybeInvokeDelegate(delegate, context);
                    if (delegateResult) {
                        if (delegateResult === ContinueSentinel) continue;
                        return delegateResult
                    }
                }
                if (context.method === "next") {
                    context.sent = context._sent = context.arg
                } else if (context.method === "throw") {
                    if (state === GenStateSuspendedStart) {
                        state = GenStateCompleted;
                        throw context.arg
                    }
                    context.dispatchException(context.arg)
                } else if (context.method === "return") {
                    context.abrupt("return", context.arg)
                }
                state = GenStateExecuting;
                var record = tryCatch(innerFn, self, context);
                if (record.type === "normal") {
                    state = context.done ? GenStateCompleted : GenStateSuspendedYield;
                    if (record.arg === ContinueSentinel) {
                        continue
                    }
                    return {
                        value: record.arg,
                        done: context.done
                    }
                } else if (record.type === "throw") {
                    state = GenStateCompleted;
                    context.method = "throw";
                    context.arg = record.arg
                }
            }
        }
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
                        return ContinueSentinel
                    }
                }
                context.method = "throw";
                context.arg = new TypeError("The iterator does not provide a 'throw' method")
            }
            return ContinueSentinel
        }
        var record = tryCatch(method, delegate.iterator, context.arg);
        if (record.type === "throw") {
            context.method = "throw";
            context.arg = record.arg;
            context.delegate = null;
            return ContinueSentinel
        }
        var info = record.arg;
        if (!info) {
            context.method = "throw";
            context.arg = new TypeError("iterator result is not an object");
            context.delegate = null;
            return ContinueSentinel
        }
        if (info.done) {
            context[delegate.resultName] = info.value;
            context.next = delegate.nextLoc;
            if (context.method !== "return") {
                context.method = "next";
                context.arg = undefined
            }
        } else {
            return info
        }
        context.delegate = null;
        return ContinueSentinel
    }
    defineIteratorMethods(Gp);
    Gp[toStringTagSymbol] = "Generator";
    Gp[iteratorSymbol] = function() {
        return this
    };
    Gp.toString = function() {
        return "[object Generator]"
    };

    function pushTryEntry(locs) {
        var entry = {
            tryLoc: locs[0]
        };
        if (1 in locs) {
            entry.catchLoc = locs[1]
        }
        if (2 in locs) {
            entry.finallyLoc = locs[2];
            entry.afterLoc = locs[3]
        }
        this.tryEntries.push(entry)
    }

    function resetTryEntry(entry) {
        var record = entry.completion || {};
        record.type = "normal";
        delete record.arg;
        entry.completion = record
    }

    function Context(tryLocsList) {
        this.tryEntries = [{
            tryLoc: "root"
        }];
        tryLocsList.forEach(pushTryEntry, this);
        this.reset(true)
    }
    runtime.keys = function(object) {
        var keys = [];
        for (var key in object) {
            keys.push(key)
        }
        keys.reverse();
        return function next() {
            while (keys.length) {
                var key = keys.pop();
                if (key in object) {
                    next.value = key;
                    next.done = false;
                    return next
                }
            }
            next.done = true;
            return next
        }
    };

    function values(iterable) {
        if (iterable) {
            var iteratorMethod = iterable[iteratorSymbol];
            if (iteratorMethod) {
                return iteratorMethod.call(iterable)
            }
            if (typeof iterable.next === "function") {
                return iterable
            }
            if (!isNaN(iterable.length)) {
                var i = -1,
                    next = function next() {
                        while (++i < iterable.length) {
                            if (hasOwn.call(iterable, i)) {
                                next.value = iterable[i];
                                next.done = false;
                                return next
                            }
                        }
                        next.value = undefined;
                        next.done = true;
                        return next
                    };
                return next.next = next
            }
        }
        return {
            next: doneResult
        }
    }
    runtime.values = values;

    function doneResult() {
        return {
            value: undefined,
            done: true
        }
    }
    Context.prototype = {
        constructor: Context,
        reset: function(skipTempReset) {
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
                        this[name] = undefined
                    }
                }
            }
        },
        stop: function() {
            this.done = true;
            var rootEntry = this.tryEntries[0];
            var rootRecord = rootEntry.completion;
            if (rootRecord.type === "throw") {
                throw rootRecord.arg
            }
            return this.rval
        },
        dispatchException: function(exception) {
            if (this.done) {
                throw exception
            }
            var context = this;

            function handle(loc, caught) {
                record.type = "throw";
                record.arg = exception;
                context.next = loc;
                if (caught) {
                    context.method = "next";
                    context.arg = undefined
                }
                return !!caught
            }
            for (var i = this.tryEntries.length - 1; i >= 0; --i) {
                var entry = this.tryEntries[i];
                var record = entry.completion;
                if (entry.tryLoc === "root") {
                    return handle("end")
                }
                if (entry.tryLoc <= this.prev) {
                    var hasCatch = hasOwn.call(entry, "catchLoc");
                    var hasFinally = hasOwn.call(entry, "finallyLoc");
                    if (hasCatch && hasFinally) {
                        if (this.prev < entry.catchLoc) {
                            return handle(entry.catchLoc, true)
                        } else if (this.prev < entry.finallyLoc) {
                            return handle(entry.finallyLoc)
                        }
                    } else if (hasCatch) {
                        if (this.prev < entry.catchLoc) {
                            return handle(entry.catchLoc, true)
                        }
                    } else if (hasFinally) {
                        if (this.prev < entry.finallyLoc) {
                            return handle(entry.finallyLoc)
                        }
                    } else {
                        throw new Error("try statement without catch or finally")
                    }
                }
            }
        },
        abrupt: function(type, arg) {
            for (var i = this.tryEntries.length - 1; i >= 0; --i) {
                var entry = this.tryEntries[i];
                if (entry.tryLoc <= this.prev && hasOwn.call(entry, "finallyLoc") && this.prev < entry.finallyLoc) {
                    var finallyEntry = entry;
                    break
                }
            }
            if (finallyEntry && (type === "break" || type === "continue") && finallyEntry.tryLoc <= arg && arg <= finallyEntry.finallyLoc) {
                finallyEntry = null
            }
            var record = finallyEntry ? finallyEntry.completion : {};
            record.type = type;
            record.arg = arg;
            if (finallyEntry) {
                this.method = "next";
                this.next = finallyEntry.finallyLoc;
                return ContinueSentinel
            }
            return this.complete(record)
        },
        complete: function(record, afterLoc) {
            if (record.type === "throw") {
                throw record.arg
            }
            if (record.type === "break" || record.type === "continue") {
                this.next = record.arg
            } else if (record.type === "return") {
                this.rval = this.arg = record.arg;
                this.method = "return";
                this.next = "end"
            } else if (record.type === "normal" && afterLoc) {
                this.next = afterLoc
            }
            return ContinueSentinel
        },
        finish: function(finallyLoc) {
            for (var i = this.tryEntries.length - 1; i >= 0; --i) {
                var entry = this.tryEntries[i];
                if (entry.finallyLoc === finallyLoc) {
                    this.complete(entry.completion, entry.afterLoc);
                    resetTryEntry(entry);
                    return ContinueSentinel
                }
            }
        },
        "catch": function(tryLoc) {
            for (var i = this.tryEntries.length - 1; i >= 0; --i) {
                var entry = this.tryEntries[i];
                if (entry.tryLoc === tryLoc) {
                    var record = entry.completion;
                    if (record.type === "throw") {
                        var thrown = record.arg;
                        resetTryEntry(entry)
                    }
                    return thrown
                }
            }
            throw new Error("illegal catch attempt")
        },
        delegateYield: function(iterable, resultName, nextLoc) {
            this.delegate = {
                iterator: values(iterable),
                resultName: resultName,
                nextLoc: nextLoc
            };
            if (this.method === "next") {
                this.arg = undefined
            }
            return ContinueSentinel
        }
    }
}(function() {
    return this || typeof self === "object" && self
}() || Function("return this")());

// enter your javascript code here
import {
    serialPort
} from 'https://mblock-expanded.oss-cn-shenzhen.aliyuncs.com/015e089251944dd28644bb5aaf266b15.js';
let lastTime = 0;
let arduinoBoard;
let reportVersionTimeout;

const disableBlocks = {
    debug: [],
    upload: []
};

const mustLoginBlocks = [];
const triggerBlocksStatus = async (mode, app) => {}


class ExtRobotumUno2 {

    constructor() {
        this.funcs = {
            'firmwareSettingHandle': ({
                handle: (app, device, info) => {
                    const uploaderUI = app.getService('system.ui.firmware.uploader');
                    if (uploaderUI) {
                        uploaderUI.onOK((data) => {
                            device.uploadFirmware(data);
                        })
                        uploaderUI.onFail((err) => {
                            console.error(err);
                        })
                        uploaderUI.open(info);
                    }
                },
                check: () => {
                    return new Promise(async (resolve) => {
                        var latest = '2.5';
                        clearTimeout(reportVersionTimeout);
                        if (!arduinoBoard) {
                            await new Promise(res => {
                                setTimeout(res, 100);
                            })
                        }
                        if (!arduinoBoard) {
                            resolve(true);
                            return;
                        }
                        reportVersionTimeout = setTimeout(() => {
                            console.log('should update firwarm!!');
                            resolve(true);
                        }, 5100)

                        function versionHandler(e) {
                            clearTimeout(reportVersionTimeout);
                            console.log('firmata version: ', `${arduinoBoard.version.major}.${arduinoBoard.version.minor}`)
                            let shouldUpdate = latest !== `${arduinoBoard.version.major}.${arduinoBoard.version.minor}`;
                            arduinoBoard.removeListener('reportversion', versionHandler);
                            resolve(shouldUpdate);
                        }
                        arduinoBoard.removeListener('reportversion', versionHandler);
                        arduinoBoard.on('reportversion', versionHandler);
                    })
                }
            }),
            'getDigital': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'getDigital',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'getAnalog': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'getAnalog',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'setDigital': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'setDigital',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'getPulse': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'getPulse',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'setPwm': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'setPwm',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'setTone': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'setTone',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'setServo': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'setServo',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'suspend': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'suspend',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'cancelSuspend': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'cancelSuspend',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'serialWrite': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'serialWrite',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'getSerialAvailable': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'getSerialAvailable',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'serialRead': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'serialRead',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'mappingCodesCode': (args) => {
                let value = args.value != 'None' ? args.value : 0;
                let fromLow = args.fromLow != 'None' ? args.fromLow : 0;
                let fromHigh = args.fromHigh != 'None' ? args.fromHigh : 0;
                let toLow = args.toLow != 'None' ? args.toLow : 0;
                let toHigh = args.toHigh != 'None' ? args.toHigh : 0;
                return `map(${value}, ${fromLow}, ${fromHigh}, ${toLow}, ${toHigh})`;
            },
            'mapping': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'mapping',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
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
                    return this.worker.remote.runBlock(
                        'constraint',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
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
                    return this.worker.remote.runBlock(
                        'typeConversion',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'ASCIICharConversion': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'ASCIICharConversion',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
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
                    return this.worker.remote.runBlock(
                        'ASCIINumConversion',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'getULTrasonic': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'getULTrasonic',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'getTimerCodesDeclare': [
                'double currentTime = 0;',
                'double lastTime = 0;',
                `double getLastTime(){
    	return currentTime = millis()/1000.0 - lastTime;
}`
            ],
            'getTimer': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'getTimer',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'resetTimerCodesDeclare': [
                'double currentTime = 0;',
                'double lastTime = 0;'
            ],
            'resetTimer': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'resetTimer',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                }
            },
            'arduino_when_board_launch': {
                onRun: (args, app, device, block) => {
                    return this.worker.remote.runBlock(
                        'arduino_when_board_launch',
                        'onRun',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        },
                        Object.assign({}, args)
                    );
                },
                onAdd: (app, device, block) => {
                    this.worker.remote.runBlock(
                        'arduino_when_board_launch',
                        'onAdd',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        }
                    );
                },
                onRemove: (app, device, block) => {
                    this.worker.remote.runBlock(
                        'arduino_when_board_launch',
                        'onRemove',
                        device.id, {
                            id: block.id,
                            opcode: block.opcode,
                            arguments: block.arguments
                        }
                    );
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
                "enableUpload": [
                    "serialport"
                ],
                "enableOnline": [
                    "serialport"
                ],
                "shouldConnect": [
                    "serialport"
                ],
                "defaultOnline": false,
                "options": {
                    "connect": {
                        "serialport": {
                            "helpLink": "",
                            "tips": {
                                "fail": [
                                    "robotum_uno2.connect_fail_6f3210e6",
                                    "robotum_uno2.connect_fail_bd8c60d6",
                                    "robotum_uno2.connect_fail_11bb578f"
                                ]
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
                            "fail": [
                                "robotum_uno2.upload_fail_5dfaedd1",
                                "robotum_uno2.upload_fail_b754531f"
                            ]
                        },
                        "middlewares": [{
                                "name": "pinMode",
                                "func": robotumUno2UploadMiddlewarePinMode
                            },
                            {
                                "name": "arduino",
                                "params": {
                                    "sources": extSources.arduino
                                }
                            }
                        ],
                        "driver": {
                            "name": "stk500v1"
                        }
                    },
                    "firmware": {
                        "helpLink": "",
                        "tips": {
                            "success": [
                                "robotum_uno2.firmware_success_14cb65d2"
                            ],
                            "fail": [
                                "robotum_uno2.firmware_fail_ed8cdbfe"
                            ]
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
                "categoriesOrder": [
                    "CATEGORY_PIN",
                    "CATEGORY_SERIALPORT",
                    "CATEGORY_DATA",
                    "CATEGORY_SENSOR",
                    "events",
                    "control",
                    "operators",
                    "data",
                    "myBlocks"
                ]
            },
            "codeTypes": [
                "arduinoc"
            ],
            "version": "0.0.1",
            "platform": [
                "mblockpc",
                "mblockweb"
            ],
            "categories": cates(facepanels),
            "generators": extGenerators,
            "translationMap": extTranslationMap,
            "snippets": codeSnippets,
            "excludeBlocks": [],
            "generatorStartBlocks": [
                "arduino_when_board_launch"
            ],
            "feature": [
                "worker"
            ],
            "mustLoginBlocks": [],
            "disabledOffline": [],
            "disabledOnline": []
        };
    }

    getHandler() {
        if (typeof extHandler === 'object') {
            return extHandler;
        } else if (typeof extHandler === 'function') {
            return new extHandler();
        }
    }
}

export default ExtRobotumUno2;
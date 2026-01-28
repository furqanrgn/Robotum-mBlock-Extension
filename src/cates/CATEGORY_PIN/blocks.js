const blocks = (extFacePanels) => ([{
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": `digitalRead(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/)`,
                "sections": {
                    "setup": `pinMode(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,INPUT);`
                }
            }
        },
        "handler": this.funcs.getDigital
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": `analogRead(A0+/*{{this.PORT === 'None' ? 0 : this.PORT}}*/)`,
                "sections": {
                    "setup": `pinMode(A0+/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,INPUT);`
                }
            }
        },
        "handler": this.funcs.getAnalog
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": `digitalWrite(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,/*{{this.LEVEL === 'None' ? 0 : this.LEVEL}}*/);`,
                "sections": {
                    "setup": `pinMode(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,OUTPUT);`
                }
            }
        },
        "handler": this.funcs.setDigital
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": `pulseIn(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,HIGH,/*{{this.TIME === 'None' ? 0 : this.TIME}}*/)`,
                "sections": {
                    "setup": `pinMode(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,INPUT);`
                }
            }
        },
        "handler": this.funcs.getPulse
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": `analogWrite(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,/*{{this.POWER === 'None' ? 0 : this.POWER}}*/);`,
                "sections": {
                    "setup": `pinMode(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,OUTPUT);`
                }
            }
        },
        "handler": this.funcs.setPwm
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": `tone(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,/*{NOTE}*/,/*{{this.BEAT === 'None' ? 0 : this.BEAT}}*/*1000);\r\ndelay(/*{{this.BEAT === 'None' ? 0 : this.BEAT}}*/*1000);`,
                "sections": {
                    "setup": `pinMode(/*{{this.PORT === 'None' ? 0 : this.PORT}}*/,OUTPUT);`
                }
            }
        },
        "handler": this.funcs.setTone
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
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
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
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
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": `detachInterrupt(digitalPinToInterrupt(/*{PORT}*/));`,
                "sections": {
                    "setup": `pinMode(/*{PORT}*/, INPUT);`
                }
            }
        },
        "handler": this.funcs.cancelSuspend
    }
]);

export default blocks;
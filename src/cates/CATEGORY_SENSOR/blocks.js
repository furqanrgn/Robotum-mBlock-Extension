const blocks = (extFacePanels) => ([{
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": `getDistance(/*{{this.PORT1 === 'None' ? 0 : this.PORT1}}*/,/*{{this.PORT2 === 'None' ? 0 : this.PORT2}}*/)`,
                "sections": {
                    "declare": `float getDistance(int trig,int echo){\r\n    pinMode(trig,OUTPUT);\r\n    digitalWrite(trig,LOW);\r\n    delayMicroseconds(2);\r\n    digitalWrite(trig,HIGH);\r\n    delayMicroseconds(10);\r\n    digitalWrite(trig,LOW);\r\n    pinMode(echo, INPUT);\r\n    return pulseIn(echo,HIGH,30000)/58.0;\r\n}`
                }
            }
        },
        "handler": this.funcs.getULTrasonic
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": `getLastTime()`,
                "sections": {
                    "declare": this.funcs.getTimerCodesDeclare
                }
            }
        },
        "handler": this.funcs.getTimer
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": `lastTime = millis()/1000.0;`,
                "sections": {
                    "declare": this.funcs.resetTimerCodesDeclare
                }
            }
        },
        "handler": this.funcs.resetTimer
    }
]);

export default blocks;
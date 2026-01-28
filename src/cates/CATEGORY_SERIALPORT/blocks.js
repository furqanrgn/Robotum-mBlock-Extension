const blocks = (extFacePanels) => ([{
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": `Serial.println(/*{TEXT}*/);`,
                "sections": {
                    "setup": `Serial.begin(115200);`
                }
            }
        },
        "handler": this.funcs.serialWrite
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": `Serial.available()`,
                "sections": {
                    "setup": `Serial.begin(115200);`
                }
            }
        },
        "handler": this.funcs.getSerialAvailable
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": `Serial.read()`,
                "sections": {
                    "setup": `Serial.begin(115200);`
                }
            }
        },
        "handler": this.funcs.serialRead
    }
]);

export default blocks;
const blocks = (extFacePanels) => ([{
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": this.funcs.mappingCodesCode
            }
        },
        "handler": this.funcs.mapping
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": this.funcs.constraintCodesCode
            }
        },
        "handler": this.funcs.constraint
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": this.funcs.typeConversionCodesCode
            }
        },
        "handler": this.funcs.typeConversion
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": "/*{{\r\n    (function(num) {\r\n        let code = '';\r\n        if(num=='None'){\r\n            num = 0;\r\n        }\r\n        code = \"String(char(\" + num + \"))\";\r\n        return code;\r\n    })(this.NUMBER)\r\n}}*/"
            }
        },
        "handler": this.funcs.ASCIICharConversion
    },
    {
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
        "platform": [
            "mblockpc",
            "mblockweb"
        ],
        "codes": {
            "arduinoc": {
                "code": this.funcs.asciiNumConversionCodesCode
            }
        },
        "handler": this.funcs.ASCIINumConversion
    }
]);

export default blocks;
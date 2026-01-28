const blocks = (extFacePanels) => ([{
    "opcode": "control_forever",
    "blockType": "conditional",
    "checkboxInFlyout": false,
    "hidden": false,
    "gap": 12,
    "arguments": {},
    "branchCount": 1,
    "platform": [
        "mblockpc",
        "mblockweb"
    ],
    "codes": {
        "arduinoc": {
            "code": `/*{{'while(1) {'}}*/\r\n    /*{$BRANCH1}*/\r\n    _loop();\r\n}`
        }
    }
}]);

export default blocks;
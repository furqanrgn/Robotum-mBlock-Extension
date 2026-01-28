const blocks = (extFacePanels) => ([{
    "opcode": "arduino_when_board_launch",
    "blockType": "hat",
    "checkboxInFlyout": false,
    "hidden": false,
    "gap": 36,
    "arguments": {},
    "branchCount": 0,
    "platform": [
        "mblockpc",
        "mblockweb"
    ],
    "codes": {
        "arduinoc": {
            "code": "/*{$BRANCH}*/",
            "sections": {
                "lib": `#include <Arduino.h>\r\n#include <Wire.h>\r\n#include <SoftwareSerial.h>\r`
            }
        }
    },
    "handler": this.funcs.arduino_when_board_launch
}]);

export default blocks;
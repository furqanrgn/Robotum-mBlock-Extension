import blocks from './blocks.js';

const CATEGORY_PIN = (facepanels) => ({
    "name": "CATEGORY_PIN",
    "colors": [
        "#0079FF",
        "#006DE6",
        "#0061CC"
    ],
    "menuIconURI": "",
    "blockIcon": null,
    "blocks": blocks(facepanels),
    "menus": {
        "SETDIGITAL_LEVEL": [{
                "text": "SETDIGITAL_LEVEL_0",
                "value": "1"
            },
            {
                "text": "SETDIGITAL_LEVEL_1",
                "value": "0"
            }
        ],
        "SETTONE_NOTE": [{
                "text": "SETTONE_NOTE_0",
                "value": "65"
            },
            {
                "text": "SETTONE_NOTE_1",
                "value": "73"
            },
            {
                "text": "SETTONE_NOTE_2",
                "value": "82"
            },
            {
                "text": "SETTONE_NOTE_3",
                "value": "87"
            },
            {
                "text": "SETTONE_NOTE_4",
                "value": "98"
            },
            {
                "text": "SETTONE_NOTE_5",
                "value": "110"
            },
            {
                "text": "SETTONE_NOTE_6",
                "value": "123"
            },
            {
                "text": "SETTONE_NOTE_7",
                "value": "131"
            },
            {
                "text": "SETTONE_NOTE_8",
                "value": "147"
            },
            {
                "text": "SETTONE_NOTE_9",
                "value": "165"
            },
            {
                "text": "SETTONE_NOTE_10",
                "value": "175"
            },
            {
                "text": "SETTONE_NOTE_11",
                "value": "196"
            },
            {
                "text": "SETTONE_NOTE_12",
                "value": "220"
            },
            {
                "text": "SETTONE_NOTE_13",
                "value": "247"
            },
            {
                "text": "SETTONE_NOTE_14",
                "value": "262"
            },
            {
                "text": "SETTONE_NOTE_15",
                "value": "294"
            },
            {
                "text": "SETTONE_NOTE_16",
                "value": "330"
            },
            {
                "text": "SETTONE_NOTE_17",
                "value": "349"
            },
            {
                "text": "SETTONE_NOTE_18",
                "value": "392"
            },
            {
                "text": "SETTONE_NOTE_19",
                "value": "440"
            },
            {
                "text": "SETTONE_NOTE_20",
                "value": "494"
            },
            {
                "text": "SETTONE_NOTE_21",
                "value": "523"
            },
            {
                "text": "SETTONE_NOTE_22",
                "value": "587"
            },
            {
                "text": "SETTONE_NOTE_23",
                "value": "659"
            },
            {
                "text": "SETTONE_NOTE_24",
                "value": "698"
            },
            {
                "text": "SETTONE_NOTE_25",
                "value": "784"
            },
            {
                "text": "SETTONE_NOTE_26",
                "value": "880"
            },
            {
                "text": "SETTONE_NOTE_27",
                "value": "988"
            },
            {
                "text": "SETTONE_NOTE_28",
                "value": "1047"
            },
            {
                "text": "SETTONE_NOTE_29",
                "value": "1175"
            },
            {
                "text": "SETTONE_NOTE_30",
                "value": "1319"
            },
            {
                "text": "SETTONE_NOTE_31",
                "value": "1397"
            },
            {
                "text": "SETTONE_NOTE_32",
                "value": "1568"
            },
            {
                "text": "SETTONE_NOTE_33",
                "value": "1760"
            },
            {
                "text": "SETTONE_NOTE_34",
                "value": "1976"
            },
            {
                "text": "SETTONE_NOTE_35",
                "value": "2093"
            },
            {
                "text": "SETTONE_NOTE_36",
                "value": "2349"
            },
            {
                "text": "SETTONE_NOTE_37",
                "value": "2637"
            },
            {
                "text": "SETTONE_NOTE_38",
                "value": "2794"
            },
            {
                "text": "SETTONE_NOTE_39",
                "value": "3136"
            },
            {
                "text": "SETTONE_NOTE_40",
                "value": "3520"
            },
            {
                "text": "SETTONE_NOTE_41",
                "value": "3951"
            },
            {
                "text": "SETTONE_NOTE_42",
                "value": "4186"
            }
        ],
        "SUSPEND_PORT": [{
                "text": "SUSPEND_PORT_0",
                "value": "2"
            },
            {
                "text": "SUSPEND_PORT_1",
                "value": "3"
            }
        ],
        "SUSPEND_MODE": [{
                "text": "SUSPEND_MODE_0",
                "value": "RISING"
            },
            {
                "text": "SUSPEND_MODE_1",
                "value": "FALLING"
            },
            {
                "text": "SUSPEND_MODE_2",
                "value": "CHANGE"
            },
            {
                "text": "SUSPEND_MODE_3",
                "value": "LOW"
            }
        ]
    }
});

export default CATEGORY_PIN;
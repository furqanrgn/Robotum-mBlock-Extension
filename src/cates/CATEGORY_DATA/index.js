import blocks from './blocks.js';

const CATEGORY_DATA = (facepanels) => ({
    "name": "CATEGORY_DATA",
    "colors": [
        "#AB47BC",
        "#9B3EAB",
        "#8A3798"
    ],
    "menuIconURI": "",
    "blockIcon": null,
    "blocks": blocks(facepanels),
    "menus": {
        "TYPECONVERSION_TYPE": [{
                "text": "TYPECONVERSION_TYPE_0",
                "value": "int"
            },
            {
                "text": "TYPECONVERSION_TYPE_1",
                "value": "float"
            },
            {
                "text": "TYPECONVERSION_TYPE_2",
                "value": "string"
            }
        ]
    }
});

export default CATEGORY_DATA;
import blocks from './blocks.js';

const CATEGORY_SENSOR = (facepanels) => ({
    "name": "CATEGORY_SENSOR",
    "colors": [
        "#42CCFF",
        "#22C3FF",
        "#02BBFF"
    ],
    "menuIconURI": "",
    "blockIcon": null,
    "blocks": blocks(facepanels),
    "menus": {}
});

export default CATEGORY_SENSOR;
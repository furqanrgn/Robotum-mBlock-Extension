import CATEGORY_PIN from './CATEGORY_PIN/index.js';
import CATEGORY_SERIALPORT from './CATEGORY_SERIALPORT/index.js';
import CATEGORY_DATA from './CATEGORY_DATA/index.js';
import CATEGORY_SENSOR from './CATEGORY_SENSOR/index.js';
import events from './events/index.js';
import control from './control/index.js';
import operators from './operators/index.js';
import data from './data/index.js';
import myBlocks from './myBlocks/index.js';

const cates = (facepanels) => ([
    CATEGORY_PIN(facepanels), CATEGORY_SERIALPORT(facepanels), CATEGORY_DATA(facepanels), CATEGORY_SENSOR(facepanels), events(facepanels), control(facepanels), operators(facepanels), data(facepanels), myBlocks(facepanels)
]);

export default cates;
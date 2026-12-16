import type { Template } from "../types";

import bookable from "./bookable";
import heliovane from "./heliovane";

type Templates = {
    version: string;
    templates: Template[];
}

const templates: Templates = {
    version: '2',
    templates: [
        bookable,
        heliovane
    ],
}

export default templates;
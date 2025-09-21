"use strict";
// console.log("Hello, MySportsStore-1")
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = require("http");
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const config_1 = require("./config"); // [#15 Using configuration data]
const routes_1 = require("./routes"); // [#18 Applying routes to the server.ts ]
const helpers_1 = require("./helpers"); // [#25 Completing the template setup]
const errors_1 = require("./errors"); // [#33+ Setting up error handlers]
// const port = 5000;
const port = (0, config_1.getConfig)("http:port", 5000);
const expressApp = (0, express_1.default)();
expressApp.use((0, helmet_1.default)());
expressApp.use(express_1.default.json());
expressApp.use(express_1.default.urlencoded({ extended: true }));
expressApp.use(express_1.default.static("node_modules/bootstrap/dist"));
(0, helpers_1.createTemplates)(expressApp);
// expressApp.get("/", (req, resp) => {
//   resp.send("Hello, SportsStore (server.ts)");
// });
(0, routes_1.createRoutes)(expressApp); // [#18 Applying routes to the server.ts ]
(0, errors_1.createErrorHandlers)(expressApp); // [#33+ Setting up error handlers]
const server = (0, http_1.createServer)(expressApp);
server.listen(port, () => console.log(`HTTP Server listening on port ${port}`));

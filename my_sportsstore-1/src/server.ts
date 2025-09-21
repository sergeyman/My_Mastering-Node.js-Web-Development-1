// console.log("Hello, MySportsStore-1")

import { createServer } from "http";
import express, { Express } from "express";
import helmet from "helmet";

import { getConfig } from "./config"; // [#15 Using configuration data]
import { createRoutes } from "./routes"; // [#18 Applying routes to the server.ts ]
import { createTemplates } from "./helpers"; // [#25 Completing the template setup]
import { createErrorHandlers } from "./errors"; // [#33+ Setting up error handlers]
import e from "express";

// const port = 5000;
const port = getConfig("http:port", 5000);

const expressApp: Express = express();

expressApp.use(helmet());
expressApp.use(express.json());
expressApp.use(express.urlencoded({ extended: true }));

expressApp.use(express.static("node_modules/bootstrap/dist"));
createTemplates(expressApp);

// expressApp.get("/", (req, resp) => {
//   resp.send("Hello, SportsStore (server.ts)");
// });
createRoutes(expressApp); // [#18 Applying routes to the server.ts ]
createErrorHandlers(expressApp); // [#33+ Setting up error handlers]

const server = createServer(expressApp);

server.listen(port, () => console.log(`HTTP Server listening on port ${port}`));

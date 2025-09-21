"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isDevelopment = void 0;
const environment_1 = require("../config/environment");
const isDevelopment = (value) => {
    return (0, environment_1.getEnvironment)() === environment_1.Env.Development;
};
exports.isDevelopment = isDevelopment;

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
var express_1 = __importDefault(require("express"));
var http_errors_1 = __importDefault(require("http-errors"));
var exampleRoutes_1 = __importDefault(require("./routes/exampleRoutes"));
var userRoutes_1 = __importDefault(require("./routes/userRoutes"));
var mongoose_1 = __importDefault(require("mongoose"));
var config_1 = require("./config");
var errorHanlder_1 = require("./middleware/errorHanlder");
var passport_1 = __importDefault(require("passport"));
var passport_2 = __importDefault(require("./middleware/passport"));
var cookie_parser_1 = __importDefault(require("cookie-parser"));
var cors_1 = __importDefault(require("cors"));
exports.app = (0, express_1.default)();
// ✅ IMPORTANT: CORS must be FIRST, before any other middleware
exports.app.use((0, cors_1.default)({
    origin: true,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Cookie"],
    exposedHeaders: ["Set-Cookie"],
}));
// Handle OPTIONS requests explicitly
exports.app.options("*", (0, cors_1.default)());
exports.app.use(express_1.default.json());
exports.app.use((0, cookie_parser_1.default)());
exports.app.use(passport_1.default.initialize());
(0, passport_2.default)(passport_1.default);
exports.app.use("/", exampleRoutes_1.default);
exports.app.use("/user", userRoutes_1.default);
exports.app.use(function () {
    throw (0, http_errors_1.default)(404, "Route not found");
});
exports.app.use(errorHanlder_1.errorHandler);
mongoose_1.default
    .connect(config_1.DB)
    .then(function () {
    console.log("Connected to db");
    exports.app.listen(config_1.PORT, function () {
        console.log("Listening On PORT ".concat(config_1.PORT));
    });
})
    .catch(function () {
    throw (0, http_errors_1.default)(501, "Unable to connect database");
});

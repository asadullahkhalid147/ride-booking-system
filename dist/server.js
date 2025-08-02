"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const app_1 = __importDefault(require("./app"));
let server;
const startServer = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield mongoose_1.default.connect("mongodb+srv://rideAdmin:bYxRMkhM7H9vGVCD@cluster0.ov3kg.mongodb.net/ride-db?retryWrites=true&w=majority&appName=Cluster0");
        console.log("connected to Db!!");
        server = app_1.default.listen(5000, () => {
            console.log("Server is listening to port 5000");
        });
    }
    catch (error) {
        console.log(error);
    }
});
startServer();
process.on("unhandledRejection", (error) => {
    console.log("Unhandled Rejection detected, server shutting down... ... ...", error);
    if (server) {
        server.close(() => {
            process.exit(1); // terminal close hoye jabe
        });
        process.exit(1);
    }
});
// creating an unhandled Rejection --> Promise resolve na kora
// Promise.reject(new Error("I forgot to resolve the promise"))
process.on("uncaughtException", (error) => {
    console.log("Uncaught Exception error: ", error);
    if (server) {
        server.close(() => {
            process.exit(1);
        });
    }
    process.exit(1);
});
// creating an uncaught exception
// throw new error("Something went wrong")
process.on("SIGTERM", () => {
    console.log("SIGTERM signal received. Server shutting down");
    if (server) {
        server.close(() => {
            process.exit(1);
        });
    }
    process.exit(1);
});
process.on("SIGINT", () => {
    console.log("SIGINT Signal received ...");
    if (server) {
        server.close(() => {
            process.exit(1);
        });
    }
    process.exit(1);
});

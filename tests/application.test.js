const request = require("supertest");
const app = require("../src/app");

describe("Application API", () => {

    test("Get applications requires login", async () => {
        const response = await request(app)
            .get("/api/applications/my");

        expect(response.statusCode).toBe(401);
    });

});
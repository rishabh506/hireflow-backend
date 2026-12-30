const request = require("supertest");
const app = require("../src/app");

describe("HireFlow API", () => {

    test("API should be running", async () => {
        const response = await request(app)
            .get("/");

        expect(response.statusCode).toBe(200);

        expect(response.body.message)
            .toBe("HireFlow API is running");
    });

    test("Registration requires valid data", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({});

        expect(response.statusCode).toBe(400);
    });

    test("Login requires email and password", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({});

        expect(response.statusCode).toBe(400);
    });

});
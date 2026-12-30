const request = require("supertest");
const app = require("../src/app");

describe("Job API", () => {

    test("Job creation requires login", async () => {
        const response = await request(app)
            .post("/api/jobs")
            .send({
                title: "Backend Intern"
            });

        expect(response.statusCode).toBe(401);
    });

});
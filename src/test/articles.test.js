const request = require("supertest");
const app = require("../app");

describe("Articles API Endpoints", () => {
  // Test untuk GET /api/articles
  it("should return 200 and a list of articles", async () => {
    const res = await request(app).get("/api/articles");
    
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("success", true);
    expect(res.body).toHaveProperty("results");
  });

  // Test untuk GET /api/articles dengan limit
  it("should handle pagination query params", async () => {
    const res = await request(app).get("/api/articles?page=1&limit=5");
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.pagination).toBeDefined();
    expect(res.body.pagination.limit).toEqual(5);
  });
});
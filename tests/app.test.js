const request = require("supertest");
const app = require("../src/app");
const pool = require("../src/db/config");

// ======================================================
// AUTHORS API
// ======================================================

describe("AUTHORS API", () => {

  test("GET /authors should return 200 and array", async () => {
    const res = await request(app).get("/authors");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // =========================
  // CREATE AUTHOR
  // =========================

  test("POST /authors - should create author and return 201", async () => {
    const uniqueEmail = `test_${Date.now()}@mail.com`;
  
    const res = await request(app).post("/authors").send({
    name: "Test Author",
    email: uniqueEmail,
    bio: "Test bio"
  });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.email).toBe(uniqueEmail);
  });

  // =========================
  // VALIDATION EMPTY FIELDS
  // =========================

  test("POST /authors - should return 400 if missing fields", async () => {
    const res = await request(app).post("/authors").send({
      name: ""
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("name and email are required");
  });

  // =========================
  // VALIDATION DUPLICATE EMAIL
  // =========================

  test("POST /authors - should fail if email already exists", async () => {
    const res = await request(app).post("/authors").send({
      name: "Duplicate User",
      email: "carlos@example.com",
      bio: "duplicate test"
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Email already exists");
  });

  // =========================
  // UPDATE AUTHOR
  // =========================

    test("PUT /authors/:id should update author", async () => {

    // create author
    const createRes = await request(app)
      .post("/authors")
      .send({
        name: "Author Update",
        email: `update_${Date.now()}@mail.com`,
        bio: "original bio"
      });

    const authorId = createRes.body.id;

    // update
    const res = await request(app)
      .put(`/authors/${authorId}`)
      .send({
        name: "Author Updated",
        email: `updated_${Date.now()}@mail.com`,
        bio: "updated bio"
      });

    expect(res.statusCode).toBe(200);

    expect(res.body.name)
      .toBe("Author Updated");

  });

  // =========================
  // DELETE AUTHOR
  // =========================
  test("DELETE /authors/:id should delete author", async () => {

    // create author
    const createRes = await request(app)
      .post("/authors")
      .send({
        name: "Author Delete",
        email: `delete_${Date.now()}@mail.com`,
        bio: "delete test"
      });

    const authorId = createRes.body.id;

    // delete
    const res = await request(app)
      .delete(`/authors/${authorId}`);

    expect(res.statusCode).toBe(204);

  });


  afterAll(async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
  });

});

// ======================================================
// POSTS API
// ======================================================


describe("POSTS API", () => {
  
  // =========================
  // GET ALL POSTS
  // =========================

    test("GET /posts should return 200 and array", async () => {
  const res = await request(app).get("/posts");

  expect(res.statusCode).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
});

  // =========================
  // GET POST BY ID
  // =========================

test("GET /posts/:id should return a post", async () => {
  const res = await request(app).get("/posts/1");

  expect(res.statusCode).toBe(200);
  expect(res.body).toHaveProperty("id");
  expect(res.body.id).toBe(1);
});

  // =========================
  // GET POSTS BY AUTHOR
  // =========================

test("GET /posts/author/:id should return posts by author", async () => {
  const res = await request(app).get("/posts/author/1");

  expect(res.statusCode).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
});

 // =========================
  // CREATE POST
  // =========================

test("POST /posts should create a post and return 201", async () => {
  const res = await request(app).post("/posts").send({
    title: "Test Post",
    content: "Test post content",
    author_id: 1,
    published: true
  });

  expect(res.statusCode).toBe(201);
  expect(res.body).toHaveProperty("id");
  expect(res.body.title).toBe("Test Post");
});

  // =========================
  // VALIDATION POSTS
  // =========================

test("POST /posts should return 400 if missing fields", async () => {
  const res = await request(app).post("/posts").send({
    title: ""
  });

  expect(res.statusCode).toBe(400);
});

 // =========================
  // UPDATE POST
  // =========================
  test("PUT /posts/:id should update post", async () => {

    // create post
    const createRes = await request(app)
      .post("/posts")
      .send({
        title: "Post Original",
        content: "original content",
        author_id: 1,
        published: true
      });

    const postId = createRes.body.id;

    // update
    const res = await request(app)
      .put(`/posts/${postId}`)
      .send({
        title: "Post Updated",
        content: "updated content",
        author_id: 1,
        published: false
      });

    expect(res.statusCode).toBe(200);

    expect(res.body.title)
      .toBe("Post Updated");

  });

  // =========================
  // DELETE POST
  // =========================
  test("DELETE /posts/:id should delete post", async () => {

    // create post
    const createRes = await request(app)
      .post("/posts")
      .send({
        title: "Post Delete",
        content: "content to delete",
        author_id: 1,
        published: true
      });

    const postId = createRes.body.id;

    // delete
    const res = await request(app)
      .delete(`/posts/${postId}`);

    expect(res.statusCode).toBe(204);

  });

  
});

afterAll(async () => {
  await pool.end();
});

// ======================================================
// COMMENTS API
// ======================================================

describe("COMMENTS API", () => {

  // =========================
  // GET ALL COMMENTS
  // =========================
  test("GET /comments should return 200 and array", async () => {
    const res = await request(app).get("/comments");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // =========================
  // GET COMMENTS BY POST
  // =========================
  test("GET /comments/post/:postId should return comments", async () => {
    const res = await request(app).get("/comments/post/1");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // =========================
  // CREATE COMMENT
  // =========================
  test("POST /comments should create a comment and return 201", async () => {
    const res = await request(app)
      .post("/comments")
      .send({
        post_id: 1,
        author_id: 1,
        content: "Automated test comment"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.content).toBe("Automated test comment");
  });

  // =========================
  // VALIDATION TEST
  // =========================
  test("POST /comments should return 400 if missing fields", async () => {
    const res = await request(app)
      .post("/comments")
      .send({
        content: ""
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe(
      "post_id, author_id and content are required"
    );
  });

});

// ======================================================
// INVALID INPUT
// ======================================================
describe("INVALID INPUT", () => {
  test("a non-numeric id should return 400", async () => {
    const res = await request(app).get("/authors/abc");
    expect(res.statusCode).toBe(400);
  });

  test("an unknown id should return 404", async () => {
    const res = await request(app).get("/authors/999999");
    expect(res.statusCode).toBe(404);
  });

  test("a comment on a missing post should return 400", async () => {
    const res = await request(app)
      .post("/comments")
      .send({ post_id: 999999, author_id: 1, content: "x" });
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("The referenced author or post does not exist");
  });

  test("a request without a body should return 400", async () => {
    const res = await request(app).post("/posts");
    expect(res.statusCode).toBe(400);
  });

  test("a partial post update should keep the other fields", async () => {
    const created = await request(app)
      .post("/posts")
      .send({ title: "Before", content: "Same content", author_id: 1 });
    expect(created.body.published).toBe(false);

    const res = await request(app)
      .put(`/posts/${created.body.id}`)
      .send({ title: "After" });
    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe("After");
    expect(res.body.content).toBe("Same content");
  });
});

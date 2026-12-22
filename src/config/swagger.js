const swaggerDocument = {
  openapi: "3.0.0",

  info: {
  title: "Blog Posts REST API",
  version: "1.0.0",
  description:
    "REST API built with Node.js, Express and PostgreSQL featuring CRUD operations, relational database design, OpenAPI documentation, and automated tests."
},

  servers: [
    {
      url: "/"
    }
  ],

  paths: {

    // =========================
    // AUTHORS
    // =========================
    "/authors": {

      get: {
        summary: "List all authors",

        responses: {
          200: {
            description: "List of authors"
          }
        }
      },

      post: {
        summary: "Create an author",

        requestBody: {
          required: true,

          content: {
            "application/json": {
              example: {
                name: "Jane",
                email: "jane@example.com",
                bio: "Technical writer"
              }
            }
          }
        },

        responses: {
          201: {
            description: "Author created"
          }
        }
      }
    },

    // =========================
    // AUTHORS BY ID
    // =========================
    "/authors/{id}": {

      get: {
        summary: "Get an author by ID",

        parameters: [
          {
            name: "id",
            in: "path",
            required: true
          }
        ],

        responses: {
          200: {
            description: "Author found"
          },

          404: {
            description: "Author not found"
          }
        }
      },

      put: {
        summary: "Update an author by ID",

        parameters: [
          {
            name: "id",
            in: "path",
            required: true
          }
        ],

        requestBody: {
          required: true,

          content: {
            "application/json": {
              example: {
                name: "Jane Updated",
                email: "jane.updated@example.com",
                bio: "Updated bio"
              }
            }
          }
        },

        responses: {
          200: {
            description: "Author updated"
          },

          404: {
            description: "Author not found"
          }
        }
      },

      delete: {
        summary: "Delete an author by ID",

        parameters: [
          {
            name: "id",
            in: "path",
            required: true
          }
        ],

        responses: {
          204: {
            description: "Author deleted"
          },

          404: {
            description: "Author not found"
          }
        }
      }
    },

    // =========================
    // POSTS
    // =========================
    "/posts": {

      get: {
        summary: "List all posts",

        responses: {
          200: {
            description: "List of posts"
          }
        }
      },

      post: {
        summary: "Create a post",

        requestBody: {
          required: true,

          content: {
            "application/json": {
              example: {
                title: "My post",
                content: "Content",
                author_id: 2,
                published: true
              }
            }
          }
        },

        responses: {
          201: {
            description: "Post created"
          }
        }
      }
    },

    // =========================
    // POSTS BY ID
    // =========================
    "/posts/{id}": {

      get: {
        summary: "Get a post by ID",

        parameters: [
          {
            name: "id",
            in: "path",
            required: true
          }
        ],

        responses: {
          200: {
            description: "Post found"
          },

          404: {
            description: "Post not found"
          }
        }
      },

      put: {
        summary: "Update a post by ID",

        parameters: [
          {
            name: "id",
            in: "path",
            required: true
          }
        ],

        requestBody: {
          required: true,

          content: {
            "application/json": {
              example: {
                title: "Post updated",
                content: "Updated content",
                author_id: 1,
                published: false
              }
            }
          }
        },

        responses: {
          200: {
            description: "Post updated"
          },

          404: {
            description: "Post not found"
          }
        }
      },

      delete: {
        summary: "Delete a post by ID",

        parameters: [
          {
            name: "id",
            in: "path",
            required: true
          }
        ],

        responses: {
          204: {
            description: "Post deleted"
          },

          404: {
            description: "Post not found"
          }
        }
      }
    },

    // =========================
    // POSTS BY AUTHOR
    // =========================
    "/posts/author/{authorId}": {

      get: {
        summary: "List an author's posts",

        parameters: [
          {
            name: "authorId",
            in: "path",
            required: true
          }
        ],

        responses: {
          200: {
            description: "List of the author's posts"
          },

          404: {
            description: "Author not found"
          }
        }
      }
    },

    // =========================
    // COMMENTS
    // =========================
    "/comments": {

      get: {
        summary: "List all comments",

        responses: {
          200: {
            description: "List of comments"
          }
        }
      },

      post: {
        summary: "Create a comment",

        requestBody: {
          required: true,

          content: {
            "application/json": {
              example: {
                post_id: 1,
                author_id: 1,
                content: "Great article"
              }
            }
          }
        },

        responses: {
          201: {
            description: "Comment created"
          }
        }
      }
    },

    // =========================
    // COMMENTS BY POST
    // =========================
    "/comments/post/{postId}": {

      get: {
        summary: "List a post's comments",

        parameters: [
          {
            name: "postId",
            in: "path",
            required: true
          }
        ],

        responses: {
          200: {
            description: "List of the post's comments"
          }
        }
      }
    }
  }
};

module.exports = swaggerDocument;
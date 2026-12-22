INSERT INTO authors (name, email, bio) VALUES

 ('Ana García', 'ana@example.com', 'Full stack developer who enjoys Node.js'),

 ('Carlos Ruiz', 'carlos@example.com', 'Technical writer focused on databases'),

 ('María López', 'maria@example.com', 'Software engineer focused on REST APIs');
INSERT INTO posts (title, content, author_id, published) VALUES

 ('Introduction to Node.js', 'Node.js is a JavaScript runtime...', 1, true),

 ('PostgreSQL vs MySQL', 'Both databases have advantages...', 2, true),

 ('RESTful APIs', 'REST is an architectural style...', 1, true),

 ('Error handling in Express', 'Handling errors properly...', 3, false),

 ('Async/await explained', 'Promises simplify asynchronous code...', 1, false);

INSERT INTO comments (post_id, author_id, content)
VALUES
(1, 1, 'Great article about Node.js'),
(1, 2, 'Very useful, thank you!'),
(2, 3, 'This helped me understand SQL better'),
(1, 2, 'Looking forward to the next one'),
(1, 1, 'Clear and easy to follow');
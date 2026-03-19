CREATE TABLE daily_words (
  id SERIAL PRIMARY KEY,
  word VARCHAR(50),
  translation VARCHAR(100),
  audio VARCHAR(255)
);

CREATE TABLE lessons (
  id SERIAL PRIMARY KEY,
  phrase VARCHAR(100),
  translation VARCHAR(100),
  audio VARCHAR(255)
);

CREATE TABLE quizzes (
  id SERIAL PRIMARY KEY,
  question VARCHAR(255),
  options TEXT[],
  answer VARCHAR(100)
);


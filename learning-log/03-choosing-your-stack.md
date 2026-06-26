Part A:
Web Framework: NestJS. I chose NestJS because of its folder structure and because it is easier to handle as the application grows. It provides a modular architecture that helps organize features and maintain the codebase. The trade-off is that it has a steeper learning curve and more initial boilerplate than Express.

Database: PostgreSQL. I chose PostgreSQL because my application has structured data, strong relationships, foreign keys, joins, and JSONB support for flexible attributes. The trade-off is a more rigid schema compared to a document database.

Database Access (ORM): Prisma. I chose Prisma because it is easy to use, provides type-safe database queries, and makes working with PostgreSQL much simpler. The trade-off is that it adds an abstraction layer, and for some complex queries I may still need to write raw SQL.

Validation Library: validator.js. I chose validator.js because it is simple and provides built-in validation for common inputs like email, URLs, and strings. The trade-off is that I have to define the validation logic myself, unlike schema-based validation libraries such as Zod or Joi.

Cache: Redis . I use Redis for caching and temporary data to improve performance. The trade-off is maintaining another service and handling cache invalidation.

Background Jobs: BullMQ . I use BullMQ for background tasks like emails and notifications so they do not block user requests. The trade-off is additional infrastructure and queue management.

File Storage: S3-compatible storage . I use it for storing uploaded files like resumes instead of keeping them in the database. The trade-off is managing an external storage service and file access.

The decision I debated the most was Express vs NestJS. I have experience with Express, so it was a familiar choice. What tipped the decision for me was NestJS's folder structure and modular architecture, which I think will make the project easier to organize and maintain as it grows. The trade-off is that NestJS has a steeper learning curve and more boilerplate than Express.

Part B:

TypeScript would catch bugs related to types. For example, if a model receives data that is not of the required type, TypeScript would catch it early during development, whereas JavaScript would let it reach the user and fail at runtime.

The framework axis is about how much the framework provides out of the box. A minimal framework like Express gives you more freedom but requires more setup. A batteries-included framework like NestJS provides features like modules, dependency injection, and a structured folder layout. I chose NestJS because it makes the project easier to organize and maintain as it grows.

Raw SQL means writing SQL queries yourself, giving you full control. A query builder helps you build SQL queries using code while still staying close to SQL. An ORM maps database tables to objects and hides most of the SQL. The danger of relying too much on an ORM is that it can hide inefficient SQL queries, leading to problems like the N+1 query problem if you are not careful.

TypeScript types only exist during development and are removed at runtime. When a request comes from a client, TypeScript cannot validate it because it no longer exists. A schema library like Zod validates the incoming request at runtime and ensures the data matches the expected format before it reaches the application.

Redis has two jobs in this stack. First, it is used for caching to improve performance by storing frequently accessed data. Second, it is used by BullMQ as the backend for managing background job queues, such as sending emails or processing notifications.

Quick quiz
Fasle
Nestjs
ORM
run time
Caching to improve performance.
Job queue backend for BullMQ to process background jobs like emails and notifications.
PART A:
Why this Database: 
I chose a relational database because of joins. If I want to use joins and get data from multiple tables like the jobs table, applicant table, and company table, I can have an efficient query rather than having an N+1 query problem. A job portal usually has a structured schema like job title, job description, company name, etc. It has clear relationships and rules, so a schema-first model is a good fit. Also, this system has a lot of foreign key enforcement.

Where I'd lose:
Widly varying job attributes is a case where a pure document model is genuinely better as engineering jobs require tech stack,
years of experience, and backend/frontend. A sales job has commission plan, quota, etc. A designer job role has portfolio links. Everytime a user opens a job page i will log user_id, job_id, timestamps this can be easily managed by a document based database.
But I still would not add a second database because I am already using PostgreSQL, and it gives me both relational structure and JSON/JSONB support. So I can keep the core relational data like companies, jobs, applicants, and applications in normalized tables, while storing variable job-specific attributes in a JSONB column if needed. That avoids the extra complexity of maintaining two databases while still giving me flexibility where the schema varies.

Part B:

Relational vs document

Relational stores data in tables with fixed schema and relationships between entities like jobs, companies, applicants, and applications. It enforces rules like foreign keys, constraints, and consistency inside the database. Document stores flexible JSON-like data where each record can have different structure, and most validation and relationship handling is done in application code instead of being enforced strictly by the database.

Transactions & atomicity

A transaction is a group of database operations that either all succeed or all fail together. In my application, atomicity means if I am submitting applications for multiple jobs (like a shortlist), either all application records are created successfully or none of them are created. Without atomicity, I can end up in a bad state where some jobs are applied successfully and some fail, so the shortlist becomes partially applied and inconsistent. Or can double apply can be form.

Foreign keys & referential integrity

A foreign key guarantees that a value must exist in the referenced table, so I cannot insert invalid relationships. In my application, with applications.job_id → jobs.id, the database will refuse inserting an application with a job_id that does not exist, and it will also refuse deleting a job if it is still referenced by applications (unless cascade is defined).

Joins

A join is used to combine data from multiple tables based on a related key. In my application, a common screen is the job detail page where I need data from jobs, companies, and applications. Without joins, I would need multiple separate queries and merge data in application code, which can lead to inefficient queries and N+1 type problems.

The JSONB hybrid

Postgres allows me to keep relational structure in tables while also storing flexible fields in a JSONB column for variable data. In my jobs table, title and company_id belong in real columns because I will filter and join on them frequently. tech_stack and commission_plan belong in JSONB attributes because they vary across different job types and are not consistent for every job.





QUICK QUIZ:
1-> Atomicity
2-> Foreign Key
3-> binary,  it delivers dramatically faster query performance and supports powerful indexing.
4-> N + 1 problem
5-> Location for filtered and tech_stack or portfolio for display.
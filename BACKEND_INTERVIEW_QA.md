# Backend Interview Questions: API Monitoring System

This document contains 50 interview questions based entirely on the backend architecture of this API Monitoring System. The questions range from beginner to advanced and include follow-up questions to test deeper understanding.

## 🟢 Beginner Level (Concepts, Stack & Structure)

**Q1. What is the primary responsibility of the `Ingest Service` in this architecture?**
*Answer:* It acts as the entry point for incoming telemetry data (API logs/hits) from client applications. Its sole job is to receive the payload quickly, validate it, and push it to a message queue (RabbitMQ), returning a 200 OK as fast as possible.
*Follow-up:* Why don't we just save the incoming request directly to the database in the Ingest Service?

**Q2. What is the role of the `demo/monitoring.js` file?**
*Answer:* It behaves as a client-side SDK or middleware. It intercepts HTTP responses in the client application, captures metrics like path, status code, and response time, and asynchronously sends this data to our backend's Ingest Service.
*Follow-up:* How do you ensure this middleware doesn't crash the client's app if our backend goes down?

**Q3. Name the core technologies used in this backend stack.**
*Answer:* Node.js with Express for the web framework, MongoDB (Mongoose) and PostgreSQL (pg) for databases, RabbitMQ (amqplib) for message queuing, and Winston for logging.
*Follow-up:* What factors would make you choose PostgreSQL over MongoDB for a specific feature in this system?

**Q4. What is the purpose of the `Analytics Service`?**
*Answer:* It reads aggregated data from the databases to compute metrics like average API latency, hit counts, and HTTP status distributions, then serves them via REST APIs to the frontend React Dashboard.
*Follow-up:* How can we avoid running heavy database queries every time the dashboard is refreshed?

**Q5. Explain the folder structure: `routes` -> `controller` -> `service` -> `repository`.**
*Answer:* It's a layered architecture. `Routes` define endpoints and map to `Controllers`. `Controllers` handle HTTP requests (req/res) and pass data to `Services`. `Services` contain the core business logic. `Repositories` handle all database interactions.
*Follow-up:* If you needed to change the database from MongoDB to Postgres, which layer(s) would you need to modify?

**Q6. What is the purpose of `docker-compose.yml` in the `server/` directory?**
*Answer:* It defines and runs multi-container Docker applications. In our case, it quickly spins up the required infrastructure services like PostgreSQL, MongoDB, and RabbitMQ without requiring manual local installation.
*Follow-up:* What is the difference between building an image with a `Dockerfile` and running a service via `docker-compose`?

**Q7. How does the frontend Dashboard authenticate with the backend?**
*Answer:* Through the `Auth Service`, which handles login and registration. It issues a JSON Web Token (JWT) that the frontend stores and sends in the `Authorization` header on subsequent requests.
*Follow-up:* Where should the frontend securely store this JWT to minimize XSS risks?

**Q8. What is `bcryptjs` used for in the `Auth Service`?**
*Answer:* It is used to securely hash user passwords before storing them in the database, and to compare the hash when a user attempts to log in.
*Follow-up:* Why do we use hashing instead of encryption for passwords?

**Q9. What are Environment Variables (`.env`), and why are they used?**
*Answer:* They store configuration values (like database URIs, JWT secrets, and port numbers) external to the codebase. This keeps secrets secure and allows the application to run in different environments (dev/prod) without code changes.
*Follow-up:* How does `dotenv` make these variables available in a Node.js application?

**Q10. Why is `zod` included in the dependencies?**
*Answer:* Zod is a schema declaration and validation library. It is used to validate incoming API request bodies (like user registration details, or raw ingested logs) to ensure they have the exact correct data types before processing.
*Follow-up:* How is schema validation in Zod different from Mongoose schema validation?

**Q11. What is the `Client Service` responsible for?**
*Answer:* It manages the applications or "clients" being monitored. It handles generating, storing, and rotating API keys that client applications use to authenticate their telemetry logs sent to the backend.
*Follow-up:* How would you handle a situation where an API key is compromised?

**Q12. How does `nodemon` assist in backend development?**
*Answer:* It's a development utility that monitors the source code for changes and automatically restarts the Node.js server, saving developers from manually stopping and starting the server after every file save.
*Follow-up:* Would you use `nodemon` in a production environment? Why or why not?

**Q13. What is the purpose of `express-rate-limit`?**
*Answer:* It acts as a middleware to limit the number of repeated requests from the same IP address within a specific timeframe, protecting the ingest endpoints from spam and DDoS attacks.
*Follow-up:* Where should the rate limiter store its state if we scale the Node server to multiple instances?

**Q14. Explain what `helmet` does in an Express application.**
*Answer:* Helmet helps secure Express apps by setting various HTTP headers (like `X-Frame-Options`, `Content-Security-Policy`, etc.) to mitigate common web vulnerabilities.
*Follow-up:* Give an example of an attack that Helmet helps prevent.

**Q15. Why do we group services into domain folders (auth, analytics, ingest, client)?**
*Answer:* It follows Domain-Driven Design (DDD). It keeps logic highly cohesive by domain. If the system grows, these folders can be easily extracted into independent, deployable microservices.
*Follow-up:* What challenges do you face when actually splitting these folders into separate microservices?

---

## 🟡 Intermediate Level (Patterns, Queues & Data Flow)

**Q16. What is Dependency Injection (DI), as seen in the `Auth Service`?**
*Answer:* DI is a design pattern where an object receives its dependencies from outside rather than creating them itself. In our backend, the `AuthController` is given an `AuthService` instance, and the `AuthService` is given a `UserRepository` instance through the `dependencies.js` container.
*Follow-up:* How does DI make writing unit tests for the `AuthService` easier?

**Q17. Explain the flow of data from when a user hits the `demo` app to when it appears on the Dashboard.**
*Answer:* User hits demo app -> `monitoring.js` catches it and posts to `Ingest Service` -> `Ingest Service` pushes to RabbitMQ -> `consumer.js` (Processor) pulls from RabbitMQ and saves to DB -> `Analytics Service` queries DB -> React Dashboard fetches from `Analytics Service`.
*Follow-up:* Which part of this pipeline is asynchronous, and why?

**Q18. What is the role of RabbitMQ (amqplib) in this project?**
*Answer:* It acts as an asynchronous message broker between the high-traffic `Ingest Service` and the slower `Processor Service`. It absorbs traffic spikes by queueing the logs until the processor is ready to write them to the DB.
*Follow-up:* What is an Exchange in RabbitMQ, and do we need one for a simple task queue?

**Q19. How does `consumer.js` within the Processor Service interact with RabbitMQ?**
*Answer:* It connects to the RabbitMQ server, binds to a specific queue (e.g., `api_logs`), and listens for incoming messages. Upon receiving a message, it processes it (e.g., batch-inserting to a DB) and acknowledges (ACK) the message so it's removed from the queue.
*Follow-up:* What happens to a message in RabbitMQ if the consumer crashes before sending an ACK?

**Q20. Why do we batch records in the `Processor Service` before saving to the database?**
*Answer:* Batch inserting (e.g., taking 100 queue messages and doing a single bulk database insert) drastically reduces database connection overhead, IOPS, and network round-trips compared to inserting 100 records one by one.
*Follow-up:* What are the risks of batching, and how do you handle partial failures in a batch?

**Q21. Explain how a JWT is constructed and verified.**
*Answer:* A JWT has three parts: Header, Payload (data like userId and role), and Signature. The Auth service signs it using a secret key. A middleware later verifies the signature using the same key to ensure the token hasn't been tampered with.
*Follow-up:* If a JWT has no expiry time, how can we revoke it when a user logs out?

**Q22. What is the difference between a Repository and a Service?**
*Answer:* A Repository is responsible solely for data access and abstracting the underlying database (e.g., MongoDB/Mongoose ops). A Service consumes repositories and executes business rules/logic (e.g., checking if an email exists before creating a user).
*Follow-up:* Should a Controller ever call a Repository directly?

**Q23. Describe how you would handle structured logging in this server.**
*Answer:* I would use `winston` combined with morgan or a similar middleware to log requests in a structured JSON format. This allows log aggregation tools (like ELK standard) to parse fields (level, timestamp, traceId) efficiently.
*Follow-up:* Why is `console.log` insufficient for a production application?

**Q24. In the `dependencies.js` file, why do we export a single initialized `Container` object?**
*Answer:* It guarantees that dependencies are instantiated as singletons. Meaning, every time a route imports the controller across the lifecycle of the Node application, it uses the same cached instance rather than reconnecting to DB repositories repeatedly.
*Follow-up:* In what situation would you want a new scope/instance per request instead of a singleton?

**Q25. How do you implement graceful shutdown in this Node.js/Express system?**
*Answer:* By listening for `SIGTERM` and `SIGINT` signals. Upon receiving them, the backend should stop accepting new Express requests, finish processing in-flight requests, close the RabbitMQ connection safely, close DB connections, and then exit the process.
*Follow-up:* What might happen to the RabbitMQ queue if we force kill the Node process instantly?

**Q26. Why might this system use both MongoDB and PostgreSQL?**
*Answer:* MongoDB (NoSQL) is excellent for unstructured/semi-structured raw log data that might change schema often or come in high volumes. PostgreSQL (Relational) is ideal for strict, relational data like User Accounts, Client API Keys, and billing data ensuring ACID compliance.
*Follow-up:* How do you tie data between MongoDB and PostgreSQL since they don't share foreign keys?

**Q27. How does error handling work at the Express level in this architecture?**
*Answer:* The architecture utilizes a centralized error-handling middleware. Controllers wrap async logic in `try-catch` blocks or use a wrapper that forwards errors to `next(err)`. The global middleware catches it, logs it, and formats a standard JSON error response for the client.
*Follow-up:* How do you differentiate between operational errors (e.g., Invalid input) and programmer errors (e.g., undefined variable)?

**Q28. What does `cors` middleware do, and why is it necessary for the Dashboard?**
*Answer:* Cross-Origin Resource Sharing (CORS) allows the Dashboard (running perhaps on localhost:5173 or a different domain) to make AJAX requests to the Backend (localhost:3000). The browser blocks these by default for security, but the CORS middleware adds headers allowing it.
*Follow-up:* Should CORS allow `*` (all origins) in production? 

**Q29. How can `consumer.js` scale to handle a massive backlog of messages?**
*Answer:* Because it's reading from RabbitMQ, we can horizontally scale by spinning up multiple instances of `consumer.js` (worker nodes). RabbitMQ will automatically round-robin distribute the queue messages among all active consumers.
*Follow-up:* If two consumers process logs for the same time window, how does the Analytics database handle concurrent writes?

**Q30. Explain what a `Dead Letter Queue` (DLQ) is in the context of RabbitMQ.**
*Answer:* If the `consumer.js` repeatedly fails to process a message (e.g., malformed payload that breaks DB validation) and rejects it, RabbitMQ can route this message to a DLQ so it doesn't block the main queue and can be analyzed later.
*Follow-up:* How do you configure a DLQ using `amqplib`?

**Q31. How is `uuid` used in the telemetry logging process?**
*Answer:* `uuid` is generated to serve as a unique `traceId` or `logId` for each incoming request, ensuring every log can be uniquely identified, tracked across services, and to prevent duplicate processing.
*Follow-up:* Should the UUID be generated by the `monitoring.js` client SDK or the `Ingest Service`? 

**Q32. Discuss the difference between atomic updates and complex transactions in this backend.**
*Answer:* MongoDB supports atomic updates at the document level (e.g., `$inc` a hit counter). PostgreSQL supports full multi-table transactions. For API analytics counters, atomic updates in Mongo are faster, whereas transferring API ownership between two clients requires a SQL transaction.
*Follow-up:* What happens if an atomic update is sent twice?

**Q33. What is the role of `cookie-parser` if we already have JWTs?**
*Answer:* While JWTs can be sent in headers, they can also be securely stored in HTTP-Only cookies to prevent Cross-Site Scripting (XSS) attacks. `cookie-parser` parses the `Cookie` header and populates `req.cookies` with the token.
*Follow-up:* What is the tradeoff of using cookies versus the `Authorization` header with local storage?

**Q34. How do you implement Pagination in the `Analytics Service`?**
*Answer:* By taking `page` and `limit` query parameters from the request. In MongoDB/Mongoose, mapping these to `.skip((page - 1) * limit).limit(limit)`, and returning the data alongside the total count of documents.
*Follow-up:* Why does `.skip()` become slow with very large collections, and what's an alternative?

**Q35. How do you manage API versions for the `Ingest` and `Analytics` services?**
*Answer:* By suffixing the routes in Express (e.g., `app.use('/api/v1/ingest', IngestRouter)`). If we introduce a breaking change to the log payload schema, we can create `/v2/ingest` while maintaining backwards compatibility.
*Follow-up:* How does versioning impact the structure of the `controllers` and `services` folders?

---

## 🔴 Advanced Level (Scaling, Optimization & Architecture Deep Dives)

**Q36. How do you optimize `monitoring.js` to ensure zero impact on the consuming client's latency?**
*Answer:* It should hook into the `res.on('finish', ...)` event to process the log *after* the client app has sent its response to the user. Also, instead of making an HTTP request for every log, the SDK should maintain an in-memory buffer and use `setTimeout/setInterval` to batch-send logs asynchronously.
*Follow-up:* What happens if the client server crashes before the buffer flushes?

**Q37. Describe how you would handle database connection pooling for PostgreSQL (pg).**
*Answer:* Using `pg.Pool`, we maintain a pool of reusable database connections. Instead of opening/closing a connection per request, the application checks out a connection from the pool, runs the query, and releases it back. This prevents connection exhaustion under heavy load.
*Follow-up:* How do you determine the optimal pool size for a Node event-loop service?

**Q38. How to handle "Backpressure" if messages enter RabbitMQ faster than `consumer.js` can process them?**
*Answer:* We set a `prefetch` count on the consumer channel (`channel.prefetch(100)`). This ensures the worker only takes up to 100 unacknowledged messages at a time. If the DB is slow, the worker halts fetching, preventing out-of-memory errors in the Node process while RabbitMQ safely buffers on disk.
*Follow-up:* What happens if RabbitMQ runs out of disk space during high backpressure?

**Q39. Explain the implementation of multi-tenancy in this monitoring system.**
*Answer:* Every API log must be tagged with an `apiKey` or `clientId`. Data is logically separated in the DB. The `Analytics Service` uses row-level/document-level isolation by mandating `WHERE clientId = ?` for every query based on the authenticated user's scope.
*Follow-up:* How would you implement database-level partitioning (sharding) for different large clients?

**Q40. How does Mongoose Schema indexing impact the Analytics Service performance?**
*Answer:* The Analytics service aggregates data based on `timestamp`, `endpoint`, and `status`. Without compound indexes on `{ clientId: 1, timestamp: -1, endpoint: 1 }`, Mongo performs collection-scans. Adding proper indexes allows logarithmic time complexity for aggregations.
*Follow-up:* What is the downside of adding too many indexes to the Ingest database? 

**Q41. What is the "Outbox Pattern", and why might this system need it?**
*Answer:* If the Client Service creates a new API Key in PostgreSQL and needs to publish an event about it via RabbitMQ, doing both isn't atomically safe without dual-commit protocols. The Outbox pattern writes the event securely in a SQL table within the same transaction, and a separate worker polls it to publish to RabbitMQ.
*Follow-up:* How do you ensure the outbox poller guarantees at-least-once delivery?

**Q42. Compare pre-aggregating data upon ingestion vs on-the-fly aggregation in the Analytics Service.**
*Answer:* On-the-fly is accurate but CPU/DB intensive on read operations. Pre-aggregating (e.g., Consumer increments a counter in Mongo: `hits_2023_10_01_api_users: +1`) speeds up read-time drastically for the Dashboard, representing a shift from read-heavy architecture to a time-series roll-up architecture.
*Follow-up:* How do you architect Mongoose schemas for Time Series data? 

**Q43. How would you secure the `Ingest Service` endpoint against arbitrary generic logging attacks?**
*Answer:* 1. The payload must be structurally validated via `zod`. 2. The `apiKey` in headers must be validated aggressively (using Redis for fast caching rather than DB lookups). 3. Rate limiting per client. 4. Payload size limits via `express.json({ limit: '10kb' })`.
*Follow-up:* How does looking up an `apiKey` in Redis improve ingest latency compared to PostgreSQL?

**Q44. What happens if RabbitMQ cluster partitions (Split-Brain scenario)?**
*Answer:* In a distributed setup, if network drops between RabbitMQ nodes, they might accept conflicting messages independently. Using Quorum Queues (based on the Raft consensus algorithm) ensures data consistency, meaning a queue operation requires a majority consensus to prevent lost messages.
*Follow-up:* Does a Node.js client (`amqplib`) handle queue reconnections automatically? 

**Q45. How would you trace a single request's failure across the Client SDK, the Ingest Service, and the Processor?**
*Answer:* Implement Distributed Tracing (e.g., OpenTelemetry, Jaeger). `monitoring.js` generates an `X-Correlation-ID`, attaches it to the HTTP headers. Ingest passes it into the RabbitMQ message, and the Processor logs database failures using that exact `Correlation-ID`, allowing end-to-end trace searches in Kibana.
*Follow-up:* How do you pass the correlation ID implicitly through async functions in Node without prop-drilling? (Answer: AsyncLocalStorage).

**Q46. How do you perform database migrations with PostgreSQL in a CI/CD pipeline?**
*Answer:* Using migration tools like Knex, Prisma, or Flyway. Migrations are written as versioned SQL scripts. The CI pipeline runs `migrate:up` before deploying new application code. The application never auto-migrates in production to ensure safety.
*Follow-up:* What are zero-downtime database migrations, and how do you achieve them?

**Q47. If the `Dashboard` requires real-time graph updates, how would you migrate from REST to Server-Sent Events (SSE) or WebSockets?**
*Answer:* In the Analytics service, we integrate WebSockets (`Socket.io`). The `Processor`, after inserting into DB, can emit an event via Redis Pub/Sub. The Analytics service subscribes to Redis, receives the event, and pushes the real-time aggregated tick instantly over WebSocket to the React client.
*Follow-up:* Why might SSE be a better, lighter choice than WebSockets for this strictly one-way data stream?

**Q48. Discuss memory leak diagnosis in this Express application.**
*Answer:* Take heap snapshots using `node --inspect` or utilities like `clinic.js`. Compare snapshots under load to see which objects (often improperly closed DB connections, uncleared timers in the SDK, or large cached arrays) are not garbage collected.
*Follow-up:* How does a closure in an Express route handler easily cause a memory leak?

**Q49. Why structure the RabbitMQ implementation with an Exchange rather than direct Queue routing?**
*Answer:* Scalability of features. If we currently route logs straight to an `analytics_queue`, and later want to add an `alerts_queue` to notify customers of 500 error spikes, an Exchange (Fanout or Topic) allows routing the same message to multiple bound queues simultaneously without changing Ingest code.
*Follow-up:* What is the difference between a Topic exchange and a Fanout exchange?

**Q50. How would you implement Idempotency in the Processor Service?**
*Answer:* In case a message is read twice (due to network failure right before acking RabbitMQ), the Processor must ensure it doesn't duplicate the data. We enforce this by using the `msg.properties.messageId` (or traceId) and performing an `upsert` or checking if it exists in DB, ensuring retries have no unintended side effects.
*Follow-up:* What performance cost does idempotency introduce, and how do you mitigate it?


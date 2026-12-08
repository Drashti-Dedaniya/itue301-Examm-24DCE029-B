# itue301-Examm-24DCE029-B

# SwiftParcel Courier Booking & Tracking

React/Vite frontend and Express/Mongoose API for parcel booking, tracking, and agent operations.

## Run locally
1. Install dependencies: `cd backend && npm install`; copy `.env.example` to `.env`, set `MONGO_URI`, `JWT_SECRET`, and `PORT`.
2. Start MongoDB locally or configure Atlas, then start API: `cd backend && npm start` (server entry point: `server.js`).
3. Seed at least three Hub documents in MongoDB (`name`, `city`, six digit `pincode`, and one with `isOperational:false`). Register a customer through the UI/API. Set an agent account's role to `agent` directly in MongoDB.
4. In `frontend`, run `npm install`, set `VITE_API_URL=http://localhost:5000`, then `npm run dev`. Production bundle: `npm run build`.

## API design
The API reaches Richardson Maturity Model Level 2: resources have distinct URLs and use HTTP verbs/status codes. It does not advertise hypermedia controls, so it does not reach Level 3.

## Task 2: lazy bundle measurement
Build before and after lazy loading in the exam environment and enter the observed main JS gzip/raw sizes below. AgentPanel is imported with `React.lazy`, so Vite emits it as an independent chunk.

| Build | Main JS bundle |
|---|---:|
| Before lazy loading | Record locally |
| After lazy loading | Record from `npm run build` |

Evidence screenshots requested by the question (build output, Slow 3G Network, Postman, Compass, and logs) must be captured from the running local environment; none were fabricated in this project.

## Task 5: cache measurements
GET `/api/v1/hubs` has 60-second node-cache TTL and `X-Cache: MISS/HIT`; agent hub update invalidates `hubs:all`.

| Request | 1 | 2 | 3 | Average |
|---|---:|---:|---:|---:|
| MISS (ms) | Record | Record | Record | — |
| HIT (ms) | Record | Record | Record | — |

Record actual Postman timing values; cache hits should avoid the MongoDB read and typically reduce response time.

## Scaling analysis
With three instances, each in-process node-cache has separate contents, so reads may return stale or inconsistent hub lists. Replace it with shared Redis and invalidate the shared key on writes. Each EventEmitter also exists in only one process, so events are lost if a request lands on another instance or the process restarts. Use a durable shared queue such as RabbitMQ or Kafka with worker consumers. Stateless API instances can then scale independently while shared infrastructure owns cache state and background jobs.

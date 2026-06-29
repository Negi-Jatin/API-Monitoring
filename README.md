# Real-Time API Hit Tracking & Monitoring System

A scalable, professional, real-time API performance tracking and analytics platform. Designed and developed by **Jatin Negi** to monitor API response times, traffic patterns, status codes, and system health asynchronously without impacting the performance of client applications.

---

## 🚀 Key Features

* **Real-Time Dashboards:** Interactive visualization of API usage metrics, success/error rates, and response latency graphs.
* **Asynchronous Log Ingestion:** Uses a message queue (RabbitMQ) to offload the heavy database write queries in the background, keeping the API ingest path highly performant.
* **Hybrid Database Architecture:**
  * **MongoDB:** Used for flexible storage of raw API request headers, IP metadata, and user agent details.
  * **PostgreSQL:** Handles highly optimized, structured aggregates (total hits, error counts, latency statistics) to deliver fast dashboard queries.
* **Automated Alerting & Circuit Breaker:** Implements retry logic and circuit-breaker patterns on connection failures to prevent database bottlenecks.
* **Client Isolation:** Onboards clients securely with custom scopes, permissions, and dedicated API Keys.

---

## 🛠️ Technology Stack

* **Backend API & Ingest Service:** Node.js, Express.js, Zod (validation)
* **Message Queue:** RabbitMQ (AMQP Protocol)
* **Databases:** MongoDB (via Mongoose), PostgreSQL (via PG Pool)
* **Containerization:** Docker & Docker Compose
* **Frontend Web App:** React, Vite, Sass, ApexCharts, Lucide React

---

## ⚙️ System Architecture

```
[ Client API Requests ]
          │
          ▼
 [ Ingest API (Port 5000) ] ── (Validates API Key)
          │
          ▼
   [ RabbitMQ Queue ]
          │
          ▼
 [ Background Consumer ] ── (Processes logs asynchronously)
       /     \
      /       \
     ▼         ▼
[ MongoDB ]   [ PostgreSQL ]
(Raw Logs)    (Aggregates)
                   ▲
                   │
         [ React Dashboard (Port 5173) ]
```

---

## 🏗️ Project Structure

```
├── dashboard/               # React & Vite frontend dashboard
├── demo/                    # Demo client API showing integration
├── server/                  # Core Express server & consumer process
│   ├── src/
│   │   ├── services/        # Services (Auth, Analytics, Client, Ingest, Processor)
│   │   ├── shared/          # Configs, middlewares, models, events, utils
│   │   └── server.js        # Main API entrypoint
│   └── docker-compose.yml   # Multi-container orchestration (DBs & Services)
```

---

## 🏃 Setup & Running Instructions

### Prerequisites
* Docker Desktop & Docker Compose installed.
* Node.js v18+ installed on your host.

---

### Step 1: Start Databases & Backend Services
Navigate to the `server` directory, create a `.env` file with `JWT_SECRET`, and start the containers:
```bash
cd server
docker compose up -d --build
```
This launches:
* **PostgreSQL** (Port `5432`)
* **MongoDB** (Port `27017`)
* **RabbitMQ Management Console** (Port `15672` - User: `api_user` / Pass: `secure_password`)
* **pgAdmin Web Client** (Port `8080` - User: `admin@example.com` / Pass: `admin`)
* **API Server** (Port `5000`)
* **Background Consumer Service**

Verify the backend service is healthy:
[http://localhost:5000/health](http://localhost:5000/health)

---

### Step 2: Access & Run the Dashboard
Navigate to the `dashboard` folder, install packages, and start the development server:
```bash
cd dashboard
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your web browser. 

Since the system starts clean, you can log in using the pre-seeded Super Admin account:
* **Username:** `admin`
* **Password:** `Admin@SecurePass2026!`

---

### Step 3: Run the Integration Demo
To see the monitoring dashboard record live graphs, run the demo blog API:
```bash
cd demo/code_architecture
npm install
npm start
```
This runs a sample Blog API on port `3002`.

#### Generate traffic to monitor:
Open your browser or run curl to request these endpoints:
* **All posts:** [http://localhost:3002/api/posts](http://localhost:3002/api/posts)
* **By tags:** [http://localhost:3002/api/posts?tag=nodejs](http://localhost:3002/api/posts?tag=nodejs)
* **Post comments:** [http://localhost:3002/api/posts/1/comments](http://localhost:3002/api/posts/1/comments)

The performance statistics of these hits will update in real time on the **API Monitor Dashboard**.

---

## ✍️ Author & License

* Developed with ❤️ by **Jatin Negi**
* Licensed under the MIT License.

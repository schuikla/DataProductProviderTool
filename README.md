# Data Product Provider Tool

An interactive prototype of the Data Product Provider Tool, supporting data product providers in designing, deploying, monitoring, and managing their data products. 

This repository contains the complete software artifact, containerized using Docker and Docker Compose for seamless evaluation and replication.

## Architecture Overview

The system consists of two decoupled services orchestrated via Docker Compose:

- **Frontend:** A Single Page Application (SPA) built with React, TypeScript, Vite, Tailwind CSS, and Recharts, served via Nginx.
- **API Backend:** A lightweight mock backend powered by `json-server` and initialized with realistic domain data from `db.json`.

## Prerequisites

To run this artifact, ensure your system has the following installed:

- **Docker** (Engine 20.10+)
- **Docker Compose** (v2+)

## Quick Start Guide

Follow these steps to build and launch the platform locally.

### 1. Clone the Repository

```bash
git clone https://github.com/schuikla/DataProductProviderTool.git
cd DataProductProviderTool
```

### 2. Build and Start the Containers

Run the following command from the project root directory:

```bash
docker compose up -d --build
```

### 3. Access the Application

Once the containers are running, access the application using the following URLs:

- **Frontend UI:** [http://localhost:8081](http://localhost:8081)
- **Mock API (Data Products):** [http://localhost:3000/dataProducts](http://localhost:3000/dataProducts)

## Stopping and Cleaning Up

### Stop the Containers

To stop the running containers:

```bash
docker compose down
```

### Reset All Data

To remove the containers and associated volumes, restoring the initial mock state on the next startup:

```bash
docker compose down -v
```

**Note:** This command removes Docker volumes associated with the Compose project. Make sure you do not have any data you want to preserve.

## Project Structure

```text
data-product-management-platform/
├── src/                  # Frontend source code (React + TypeScript)
├── public/               # Static assets
├── db.json               # Initial mock database
├── Dockerfile            # Frontend Docker image
├── Dockerfile.api        # Mock API Docker image
├── docker-compose.yml    # Service orchestration
├── nginx.conf            # Nginx configuration
├── package.json          # Frontend dependencies and scripts
├── vite.config.ts        # Vite configuration
└── README.md             # Project documentation
```

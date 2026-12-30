# Executive Summary
The ram-weather-optimizer-pro-max-plus-alt-19 project aims to optimize Windows 11 Weather app RAM usage with real-time metrics and interactive dashboards. This project utilizes a FastAPI backend, a React frontend, and Tailwind CSS for styling.

# Architecture Overview
The project consists of two main components: the FastAPI backend and the React frontend. The FastAPI backend handles API requests, stores data in-memory, and provides real-time metrics. The React frontend provides an interactive dashboard for users to view and interact with the data.

## FastAPI Backend
The FastAPI backend is built using Python and utilizes the FastAPI framework. It includes endpoints for logging queries, fetching caching stats, submitting data, and resetting the in-memory data store.

## React Frontend
The React frontend is built using JavaScript and utilizes the React framework. It includes interactive dashboards, real-time status indicators, system logs visualizer, and custom beautiful metrics visualizers.

# End-to-End Mermaid Flow Diagram
```mermaid
graph LR
    A[User] -->|1. Request Data| B[React Frontend]
    B -->|2. Fetch Data| C[FastAPI Backend]
    C -->|3. Process Request| D[In-Memory Data Store]
    D -->|4. Retrieve Data| C
    C -->|5. Return Data| B
    B -->|6. Display Data| A
    A -->|7. Interact with Dashboard| B
    B -->|8. Submit Data| C
    C -->|9. Update In-Memory Data Store| D
    D -->|10. Update Metrics| C
    C -->|11. Return Updated Metrics| B
    B -->|12. Display Updated Metrics| A
```

# API Contracts
The FastAPI backend provides the following API endpoints:

* `POST /reset`: Resets the in-memory data store.
* `GET /metrics`: Retrieves real-time metrics.
* `POST /submit`: Submits data to the in-memory data store.
* `GET /data`: Retrieves data from the in-memory data store.

# Frontend Component Architecture
The React frontend consists of the following components:

* `App`: The main application component.
* `Dashboard`: The interactive dashboard component.
* `MetricsVisualizer`: The custom metrics visualizer component.
* `SystemLogsVisualizer`: The system logs visualizer component.

# Automated Testing Setup
The project utilizes Pytest for automated testing. The tests are written in the `test_app.py` file and cover the following scenarios:

* Successful API calls
* Validation errors
* In-memory state modifications

# Step-by-Step Local Running Instructions
To run the project locally, follow these steps:

1. Install the backend packages: `pip install -r requirements.txt`
2. Start the backend: `uvicorn backend.app:app --reload --port 8000`
3. Install the frontend packages: `cd frontend && npm install`
4. Start the frontend: `npm run dev`
5. Open a web browser and navigate to `http://localhost:5173`

Note: CORS allows local communication between the React frontend and the FastAPI backend. The FastAPI backend is configured to allow requests from the React dev server (`http://localhost:5173`).
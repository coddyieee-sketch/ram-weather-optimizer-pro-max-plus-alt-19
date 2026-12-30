import pytest
from fastapi.testclient import TestClient
from app import app

@pytest.fixture(autouse=True)
def reset_data():
    client = TestClient(app)
    client.post("/reset")

def test_reset_data():
    client = TestClient(app)
    response = client.post("/reset")
    assert response.status_code == 200
    assert response.json() == {"message": "Data store reset"}

def test_log_query():
    client = TestClient(app)
    response = client.post("/log_query", json={"query": "test_query"})
    assert response.status_code == 200
    assert response.json() == {"message": "Query logged"}

def test_get_data():
    client = TestClient(app)
    response = client.get("/get_data")
    assert response.status_code == 200
    assert response.json() == []

def test_submit_data():
    client = TestClient(app)
    response = client.post("/submit_data", json={"data": "test_data"})
    assert response.status_code == 200
    assert response.json() == {"message": "Data submitted"}

def test_log_query_and_get_data():
    client = TestClient(app)
    client.post("/log_query", json={"query": "test_query"})
    response = client.get("/get_data")
    assert response.status_code == 200
    assert response.json() == [{"query": "test_query"}]

def test_submit_data_and_get_data():
    client = TestClient(app)
    client.post("/submit_data", json={"data": "test_data"})
    response = client.get("/get_data")
    assert response.status_code == 200
    assert response.json() == [{"data": "test_data"}]

def test_log_query_and_submit_data_and_get_data():
    client = TestClient(app)
    client.post("/log_query", json={"query": "test_query"})
    client.post("/submit_data", json={"data": "test_data"})
    response = client.get("/get_data")
    assert response.status_code == 200
    assert response.json() == [{"query": "test_query"}, {"data": "test_data"}]
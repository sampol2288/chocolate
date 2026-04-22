"""Backend API tests for THÉOBROMA chocolate e-commerce"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://choco-interact.preview.emergentagent.com').rstrip('/')


class TestProductsAPI:
    """Products endpoint tests"""

    def test_get_all_products(self):
        r = requests.get(f"{BASE_URL}/api/products")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 8, f"Expected 8 products, got {len(data)}"

    def test_products_have_required_fields(self):
        r = requests.get(f"{BASE_URL}/api/products")
        assert r.status_code == 200
        for p in r.json():
            assert "id" in p
            assert "name" in p
            assert "price" in p
            assert "category" in p
            assert "_id" not in p  # MongoDB _id should be excluded

    def test_filter_by_category_bars(self):
        r = requests.get(f"{BASE_URL}/api/products?category=bars")
        assert r.status_code == 200
        data = r.json()
        assert len(data) == 3  # prod-001, prod-004, prod-007
        for p in data:
            assert p["category"] == "bars"

    def test_filter_by_category_truffles(self):
        r = requests.get(f"{BASE_URL}/api/products?category=truffles")
        assert r.status_code == 200
        data = r.json()
        assert len(data) == 2
        for p in data:
            assert p["category"] == "truffles"

    def test_filter_by_category_gift_boxes(self):
        r = requests.get(f"{BASE_URL}/api/products?category=gift_boxes")
        assert r.status_code == 200
        data = r.json()
        assert len(data) == 2
        for p in data:
            assert p["category"] == "gift_boxes"

    def test_filter_by_category_custom(self):
        r = requests.get(f"{BASE_URL}/api/products?category=custom")
        assert r.status_code == 200
        data = r.json()
        assert len(data) == 1
        assert data[0]["id"] == "prod-008"

    def test_filter_featured_products(self):
        r = requests.get(f"{BASE_URL}/api/products?featured=true")
        assert r.status_code == 200
        data = r.json()
        assert len(data) == 3

    def test_get_single_product(self):
        r = requests.get(f"{BASE_URL}/api/products/prod-001")
        assert r.status_code == 200
        data = r.json()
        assert data["id"] == "prod-001"
        assert data["name"] == "Dark Obsidian"
        assert data["price"] == 18.00
        assert "_id" not in data

    def test_get_product_not_found(self):
        r = requests.get(f"{BASE_URL}/api/products/nonexistent")
        assert r.status_code == 404

    def test_get_categories(self):
        r = requests.get(f"{BASE_URL}/api/categories")
        assert r.status_code == 200
        cats = r.json()
        assert isinstance(cats, list)
        assert "bars" in cats
        assert "truffles" in cats


class TestOrdersAPI:
    """Orders endpoint tests"""

    def test_create_order(self):
        payload = {
            "customer_name": "TEST_User",
            "customer_email": "test@example.com",
            "items": [
                {"product_id": "prod-001", "product_name": "Dark Obsidian", "quantity": 2, "price": 18.00}
            ],
            "total": 36.00
        }
        r = requests.post(f"{BASE_URL}/api/orders", json=payload)
        assert r.status_code == 200
        data = r.json()
        assert "id" in data
        assert data["status"] == "confirmed"
        assert data["customer_name"] == "TEST_User"
        assert data["total"] == 36.00

    def test_create_order_missing_fields(self):
        r = requests.post(f"{BASE_URL}/api/orders", json={"customer_name": "TEST_incomplete"})
        assert r.status_code == 422

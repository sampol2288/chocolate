from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# ── Models ──────────────────────────────────────────────────────────────────

class OrderItem(BaseModel):
    product_id: str
    product_name: str
    quantity: int
    price: float

class OrderCreate(BaseModel):
    customer_name: str
    customer_email: str
    items: List[OrderItem]
    total: float

class Order(OrderCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    status: str = "confirmed"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

# ── Seed Data ────────────────────────────────────────────────────────────────

PRODUCTS_DATA = [
    {
        "id": "prod-001", "name": "Dark Obsidian", "subtitle": "70% Single Origin Dark Chocolate",
        "description": "Crafted from rare Peruvian cacao, our Dark Obsidian carries deep notes of wild cherry and roasted coffee. A bold journey into darkness.",
        "long_description": "This exceptional bar begins its journey high in the Peruvian Amazon, where ancient cacao trees bear fruit cultivated for millennia. Hand-harvested, naturally fermented for 6 days, and slow-roasted to develop complex flavors before being stone-ground for 72 hours.",
        "price": 18.00, "category": "bars",
        "image": "https://images.pexels.com/photos/65882/chocolate-dark-coffee-confiserie-65882.jpeg?auto=compress&cs=tinysrgb&w=600",
        "weight": "85g", "cacao_percentage": 70, "origin": "Peru", "stock": 50,
        "featured": True, "flavor_notes": ["Wild Cherry", "Roasted Coffee", "Forest Earth"],
        "rating": 4.9, "reviews": 127
    },
    {
        "id": "prod-002", "name": "Gold Truffle Collection", "subtitle": "12 Handcrafted Dark Chocolate Truffles",
        "description": "A curated collection of twelve handcrafted truffles — from sea salt caramel to espresso ganache. Each one a small universe of flavour.",
        "long_description": "Our master chocolatiers spend two days crafting each batch of truffles. The shells are tempered dark chocolate (65%), while the centres are made with fresh cream, butter, and the finest natural ingredients sourced from around the world.",
        "price": 42.00, "category": "truffles",
        "image": "https://images.pexels.com/photos/15510969/pexels-photo-15510969.jpeg?auto=compress&cs=tinysrgb&w=600",
        "weight": "180g", "cacao_percentage": 65, "origin": "Belgium / Venezuela",
        "stock": 30, "featured": True, "flavor_notes": ["Sea Salt Caramel", "Espresso", "Raspberry"],
        "rating": 4.8, "reviews": 89
    },
    {
        "id": "prod-003", "name": "Cacao Ceremony Box", "subtitle": "The Ultimate Chocolate Gift Experience",
        "description": "A lavish gift box — two signature bars, six truffles, and a handwritten note on parchment paper. Presented in raw silk.",
        "long_description": "The Cacao Ceremony Box is our most celebrated gift. Presented in a rigid box lined with raw silk, it contains a curated journey through the world of fine chocolate — from single-origin bars to hand-rolled truffles.",
        "price": 78.00, "category": "gift_boxes",
        "image": "https://images.pexels.com/photos/29483161/pexels-photo-29483161.jpeg?auto=compress&cs=tinysrgb&w=600",
        "weight": "350g", "cacao_percentage": None, "origin": "Multiple Origins",
        "stock": 20, "featured": True, "flavor_notes": ["Curated Selection", "Luxury Experience"],
        "rating": 5.0, "reviews": 56
    },
    {
        "id": "prod-004", "name": "Salted Caramel Dreams", "subtitle": "38% Milk Chocolate with Himalayan Salt",
        "description": "Silky milk chocolate meets hand-made salted caramel. Velvet smooth, dangerously addictive.",
        "long_description": "Made from sustainably sourced Colombian cacao, our Salted Caramel Dreams bar combines the gentleness of milk chocolate with the complexity of slow-cooked caramel and a final flourish of Himalayan pink salt.",
        "price": 16.00, "category": "bars",
        "image": "https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&cs=tinysrgb&w=600",
        "weight": "85g", "cacao_percentage": 38, "origin": "Colombia",
        "stock": 45, "featured": False, "flavor_notes": ["Salted Caramel", "Vanilla", "Butterscotch"],
        "rating": 4.7, "reviews": 203
    },
    {
        "id": "prod-005", "name": "White Velvet Pralines", "subtitle": "White Chocolate with Hazelnut Praline",
        "description": "Ivory white chocolate encases a heart of silky hazelnut praline. Delicate, luxurious, utterly indulgent.",
        "long_description": "Our White Velvet Pralines begin with cocoa butter sourced from Ecuador, blended with the finest whole milk and pure vanilla. The hazelnut praline filling is made from Piedmont hazelnuts, roasted and caramelized in small batches.",
        "price": 28.00, "category": "truffles",
        "image": "https://images.pexels.com/photos/887853/pexels-photo-887853.jpeg?auto=compress&cs=tinysrgb&w=600",
        "weight": "120g", "cacao_percentage": 0, "origin": "Ecuador / Italy",
        "stock": 35, "featured": False, "flavor_notes": ["Hazelnut", "Vanilla", "Honey"],
        "rating": 4.6, "reviews": 74
    },
    {
        "id": "prod-006", "name": "The Heritage Collection", "subtitle": "A Journey Through Five Origins",
        "description": "Five single-origin bars — Peru, Madagascar, Ecuador, Venezuela, Ghana. A complete world of chocolate in one box.",
        "long_description": "Our Heritage Collection invites you on a sensory journey across five continents. Each bar represents the unique terroir of its origin — from the floral notes of Madagascar to the bold earthiness of Ghana.",
        "price": 65.00, "category": "gift_boxes",
        "image": "https://images.unsplash.com/photo-1772985740836-a79ab5ec8b5c?w=600&q=80",
        "weight": "425g", "cacao_percentage": None, "origin": "Multiple Origins",
        "stock": 25, "featured": False, "flavor_notes": ["Floral", "Fruity", "Earthy", "Nutty", "Bold"],
        "rating": 4.9, "reviews": 42
    },
    {
        "id": "prod-007", "name": "Artisan Bark", "subtitle": "72% Dark with Toasted Almonds & Sea Salt",
        "description": "Rustic, beautiful, deeply satisfying. Broken shards of 72% dark chocolate with toasted almonds and sea salt.",
        "long_description": "Our Artisan Bark is made the old way — poured onto marble, studded by hand, and broken into imperfect pieces. No two pieces are alike. The base is our signature 72% dark chocolate, slow-conched for 36 hours.",
        "price": 22.00, "category": "bars",
        "image": "https://images.pexels.com/photos/31462802/pexels-photo-31462802.jpeg?auto=compress&cs=tinysrgb&w=600",
        "weight": "150g", "cacao_percentage": 72, "origin": "Madagascar",
        "stock": 40, "featured": False, "flavor_notes": ["Toasted Almond", "Sea Salt", "Red Berry"],
        "rating": 4.8, "reviews": 161
    },
    {
        "id": "prod-008", "name": "Custom Creation", "subtitle": "Personalized Chocolate Masterpiece",
        "description": "Design your own chocolate experience. Choose your base, fillings, toppings, and engraving for a truly one-of-a-kind creation.",
        "long_description": "Our Custom Creation service lets you become the chocolatier. Choose your base chocolate (dark, milk, or white), select your filling from 12 options, choose your topping, and add a personal engraving or message.",
        "price": 35.00, "category": "custom",
        "image": "https://images.pexels.com/photos/14436361/pexels-photo-14436361.jpeg?auto=compress&cs=tinysrgb&w=600",
        "weight": "100g", "cacao_percentage": None, "origin": "Your Choice",
        "stock": 100, "featured": False, "flavor_notes": ["Your Choice", "Personalized"],
        "rating": 5.0, "reviews": 34
    }
]

# ── Routes ───────────────────────────────────────────────────────────────────

@api_router.get("/")
async def root():
    return {"message": "Théobroma API — Food of the Gods"}

@api_router.get("/products")
async def get_products(category: Optional[str] = None, featured: Optional[bool] = None):
    query = {}
    if category and category != "all":
        query["category"] = category
    if featured is not None:
        query["featured"] = featured
    products = await db.products.find(query, {"_id": 0}).to_list(100)
    return products

@api_router.get("/products/{product_id}")
async def get_product(product_id: str):
    product = await db.products.find_one({"id": product_id}, {"_id": 0})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product

@api_router.get("/categories")
async def get_categories():
    cats = await db.products.distinct("category")
    return cats

@api_router.post("/orders", response_model=Order)
async def create_order(order_data: OrderCreate):
    order = Order(**order_data.model_dump())
    doc = order.model_dump()
    await db.orders.insert_one(doc)
    return order

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def seed_products():
    count = await db.products.count_documents({})
    if count == 0:
        await db.products.insert_many(PRODUCTS_DATA)
        logger.info("Seeded %d products", len(PRODUCTS_DATA))

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

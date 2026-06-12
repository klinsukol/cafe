import os
from dotenv import load_dotenv
from supabase import create_client

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

mapping = {
    1: 'lemon.png', # Lemon Soda
    2: 'Americano.png', # Iced Americano
    3: 'MatchaLatte.png', # Matcha Latte
    4: 'thaitea.png', # Thai Milk Tea
    5: 'peachtea.png', # Peach Iced Tea
    6: 'CaramelMacchiato.png', # Caramel Macchiato
    7: 'sparking.png', # Sparkling Mineral Water
    8: 'StrawberrySmoothie.png', # Strawberry Smoothie
    9: 'CocoaFrappe.png', # Cocoa Frappe
    10: 'ColdBrew.png' # Cold Brew Coffee
}

for product_id, filename in mapping.items():
    public_url = supabase.storage.from_("Product").get_public_url(filename)
    print(f"Updating ID {product_id} with URL: {public_url}")
    supabase.table("products").update({"image_url": public_url}).eq("id", product_id).execute()

print("Images updated successfully!")

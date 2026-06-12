import os
import pandas as pd
from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("Missing SUPABASE_URL or SUPABASE_KEY")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

def import_products(excel_path):
    print(f"Reading {excel_path}...")
    df = pd.read_excel(excel_path)
    
    # Check columns
    print("Columns:", df.columns.tolist())
    
    # We expect columns like id, name, price, category, image_url
    allowed_columns = ["id", "name", "price", "category", "image_url"]
    
    # Filter the dataframe to only include columns that exist in both the dataframe and allowed_columns
    cols_to_use = [col for col in allowed_columns if col in df.columns]
    df = df[cols_to_use]
    
    # Fill NaN values if any
    df = df.fillna("")
    
    records = df.to_dict("records")
    print(f"Found {len(records)} records. Upserting into Supabase...")
    
    try:
        # Upsert records to Supabase
        response = supabase.table("products").upsert(records).execute()
        print(f"Success! Inserted/Updated {len(response.data)} records.")
    except Exception as e:
        print(f"Error upserting data: {e}")

if __name__ == "__main__":
    excel_file = r"C:\Users\klinsukc\Downloads\เรียน viecode\resource\product 3.xlsx"
    import_products(excel_file)

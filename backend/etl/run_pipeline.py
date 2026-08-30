import pandas as pd

from extract import load_all_data
from load import upload_dataframe


# Load all datasets
datasets = load_all_data()


# -------------------------------------------------
# FIX MISSING PRODUCT CATEGORIES
# -------------------------------------------------

translation_df = datasets["translation"].copy()
products_df = datasets["products"].copy()


# Get every category used by products
product_categories = set(
    products_df["product_category_name"]
    .dropna()
    .astype(str)
    .str.strip()
)


# Get categories already present in translation
translated_categories = set(
    translation_df["product_category_name"]
    .dropna()
    .astype(str)
    .str.strip()
)


# Find categories missing from translation
missing_categories = (
    product_categories - translated_categories
)


# Add missing categories
if missing_categories:

    print("\nMissing categories found:")
    print(sorted(missing_categories))

    missing_rows = pd.DataFrame({

        "product_category_name":
            sorted(missing_categories),

        "product_category_name_english":
            sorted(missing_categories)

    })

    translation_df = pd.concat(
        [translation_df, missing_rows],
        ignore_index=True
    )


# Save fixed data back into datasets
datasets["translation"] = translation_df


# -------------------------------------------------
# UPLOAD ORDER
# -------------------------------------------------

upload_order = [
    ("customers", datasets["customers"]),
    ("sellers", datasets["sellers"]),
    ("product_category_name_translation", datasets["translation"]),
    ("products", datasets["products"]),
    ("orders", datasets["orders"]),
    ("order_items", datasets["order_items"]),
    ("order_payments", datasets["payments"]),
    ("order_reviews", datasets["reviews"]),
    ("geolocation", datasets["geolocation"]),
]

# -------------------------------------------------
# RUN UPLOAD
# -------------------------------------------------

for table_name, dataframe in upload_order:

    print(f"\nUploading {table_name}")

    upload_dataframe(
        dataframe,
        table_name
    )


print("\n✓ All tables uploaded successfully.")
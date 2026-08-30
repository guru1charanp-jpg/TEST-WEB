import pandas as pd
from pathlib import Path

# backend/data/raw
DATA_PATH = Path(__file__).resolve().parent.parent / "data"


def load_csv(filename):
    file_path = DATA_PATH / filename

    if not file_path.exists():
        raise FileNotFoundError(
            f"File not found: {file_path}"
        )

    print(f"Loading: {file_path}")

    return pd.read_csv(file_path)


def load_all_data():

    return {
        "customers": load_csv(
            "olist_customers_dataset.csv"
        ),

        "orders": load_csv(
            "olist_orders_dataset.csv"
        ),

        "order_items": load_csv(
            "olist_order_items_dataset.csv"
        ),

        "payments": load_csv(
            "olist_order_payments_dataset.csv"
        ),

        "reviews": load_csv(
            "olist_order_reviews_dataset.csv"
        ),

        "products": load_csv(
            "olist_products_dataset.csv"
        ),

        "sellers": load_csv(
            "olist_sellers_dataset.csv"
        ),

        "geolocation": load_csv(
            "olist_geolocation_dataset.csv"
        ),

        "translation": load_csv(
            "product_category_name_translation.csv"
        )
    }


if __name__ == "__main__":

    datasets = load_all_data()

    for name, df in datasets.items():
        print(
            f"{name}: "
            f"{df.shape[0]} rows × "
            f"{df.shape[1]} columns"
        )
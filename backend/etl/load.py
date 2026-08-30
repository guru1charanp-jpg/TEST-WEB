import sys
from pathlib import Path
import pandas as pd

BACKEND_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BACKEND_DIR))

from app.database.supabase_client import supabaseObject as supabase


BATCH_SIZE = 500


def clean_dataframe(df):

    df = df.copy()

    # Convert column names to lowercase
    df.columns = [
        column.strip().lower()
        for column in df.columns
    ]

    # Convert integer-like floats to integers
    # Example: 287.0 -> 287
    for column in df.columns:

        if pd.api.types.is_float_dtype(df[column]):

            non_null = df[column].dropna()

            if (
                len(non_null) > 0
                and (non_null % 1 == 0).all()
            ):
                df[column] = df[column].astype("Int64")

    # Convert missing values to None
    df = df.astype(object).where(
        pd.notnull(df),
        None
    )

    return df


def upload_dataframe(df, table_name):

    df = clean_dataframe(df)

    records = df.to_dict(
        orient="records"
    )

    total = len(records)

    print(f"\nUploading {table_name}")
    print(f"Total rows: {total}")

    for start in range(
        0,
        total,
        BATCH_SIZE
    ):

        batch = records[
            start:start + BATCH_SIZE
        ]

        try:

            supabase \
                .table(table_name) \
                .upsert(batch) \
                .execute()

            print(
                f"Uploaded "
                f"{min(start + BATCH_SIZE, total)}"
                f"/{total}"
            )

        except Exception as e:

            print(
                f"Error uploading "
                f"{table_name}"
            )

            print(e)

            raise

    print(
        f"✓ {table_name} uploaded successfully"
    )
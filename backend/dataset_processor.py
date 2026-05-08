# backend/dataset_processor.py

import pandas as pd
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_FOLDER = os.path.join(BASE_DIR, "datasets")

# ----------------------------
# Load datasets only once
# ----------------------------

quotes_df = None
wiki_df = None
goodreads_df = None


def load_all_datasets():
    global quotes_df, wiki_df, goodreads_df

    try:
        quotes_path = os.path.join(DATASET_FOLDER, "quotes.csv")
        wiki_path = os.path.join(DATASET_FOLDER, "wikipedia.csv")
        goodreads_path = os.path.join(DATASET_FOLDER, "goodreads.csv")

        quotes_df = pd.read_csv(quotes_path)
        wiki_df = pd.read_csv(wiki_path)
        goodreads_df = pd.read_csv(goodreads_path)

        print("✅ All datasets loaded successfully")

    except Exception as e:
        print("❌ Dataset Loading Error:", e)


# ----------------------------
# Quotes Loader
# ----------------------------

def load_quotes(figure_name):

    try:
        filtered = quotes_df[
            quotes_df["author"].str.contains(
                figure_name,
                case=False,
                na=False
            )
        ]

        quotes = filtered["quote"].dropna().tolist()

        return quotes[:10]

    except Exception as e:
        print("Quotes Error:", e)
        return []


# ----------------------------
# Wikipedia Loader
# ----------------------------

def load_wikipedia_info(figure_name):

    try:
        filtered = wiki_df[
            wiki_df["title"].str.contains(
                figure_name,
                case=False,
                na=False
            )
        ]

        articles = filtered["text"].dropna().tolist()

        return articles[:3]

    except Exception as e:
        print("Wikipedia Error:", e)
        return []


# ----------------------------
# Goodreads Loader
# ----------------------------

def load_goodreads_quotes(figure_name):

    try:
        filtered = goodreads_df[
            goodreads_df["author"].str.contains(
                figure_name,
                case=False,
                na=False
            )
        ]

        quotes = filtered["quote"].dropna().tolist()

        return quotes[:10]

    except Exception as e:
        print("Goodreads Error:", e)
        return []
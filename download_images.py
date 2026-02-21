import os
import requests
from duckduckgo_search import DDGS
from time import sleep

products = [
    {"name": "Breville Barista Express espresso machine official", "slug": "breville-barista-express"},
    {"name": "De'Longhi Magnifica S espresso machine official", "slug": "delonghi-magnifica-s"},
    {"name": "Gaggia Classic Pro espresso machine official", "slug": "gaggia-classic-pro"},
    {"name": "Rancilio Silvia V6 espresso machine official", "slug": "rancilio-silvia-v6"},
    {"name": "Flair Espresso Pro 2 espresso maker official", "slug": "flair-espresso-pro-2"},
    {"name": "Lelit Anna PL41TEM espresso machine official", "slug": "lelit-anna-pl41tem"},
    {"name": "Baratza Encore ESP coffee grinder official", "slug": "baratza-encore-esp"},
    {"name": "Eureka Mignon Manuale grinder official", "slug": "eureka-mignon-notte"},
    {"name": "1Zpresso JX-Pro manual grinder official", "slug": "1zpresso-jx-pro"},
    {"name": "Niche Zero coffee grinder official", "slug": "niche-zero"}
]

os.makedirs("public/images/products", exist_ok=True)

with DDGS() as ddgs:
    for product in products:
        print(f"Searching for {product['name']}...")
        try:
            results = list(ddgs.images(product['name'], max_results=3))
            if results:
                # Try downloading images until one succeeds
                for res in results:
                    url = res['image']
                    print(f"Downloading {url}...")
                    try:
                        response = requests.get(url, timeout=10)
                        if response.status_code == 200:
                            filepath = f"public/images/products/{product['slug']}.jpg"
                            with open(filepath, "wb") as f:
                                f.write(response.content)
                            print(f"Saved {filepath}")
                            break
                    except Exception as e:
                        print(f"Failed to download {url}: {e}")
            else:
                print(f"No results found for {product['name']}")
            sleep(2)
        except Exception as e:
            print(f"Error searching for {product['name']}: {e}")
            sleep(5)

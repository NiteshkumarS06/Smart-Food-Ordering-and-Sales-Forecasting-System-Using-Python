from repo.forecast_repo import get_forecast_data

def fetch_all_forecasts():
    df = get_forecast_data()
    return df.to_dict(orient="records")


def fetch_by_product(product_name):
    df = get_forecast_data()
    filtered = df[df["Product"] == product_name]
    return filtered.to_dict(orient="records")


def fetch_by_date(date):
    df = get_forecast_data()
    filtered = df[df["Date"] == date]
    return filtered.to_dict(orient="records")
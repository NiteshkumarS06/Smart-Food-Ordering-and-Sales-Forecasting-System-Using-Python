import pandas as pd

def get_forecast_data():
    df = pd.read_csv("data/product_demand_14days.csv")

    df["Predicted_Demand"] = df["Predicted_Demand"].round()
    df["Date"] = pd.to_datetime(df["Date"]).dt.strftime("%Y-%m-%d")

    return df
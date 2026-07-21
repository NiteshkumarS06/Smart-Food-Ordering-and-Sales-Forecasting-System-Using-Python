from flask import Blueprint
from service.forecast_service import (
    fetch_all_forecasts,
    fetch_by_product,
    fetch_by_date
)

forecast_bp = Blueprint("forecast", __name__)

@forecast_bp.route("/forecast", methods=["GET"])
def get_all():
    return fetch_all_forecasts()


@forecast_bp.route("/forecast/product/<product_name>", methods=["GET"])
def get_product(product_name):
    return fetch_by_product(product_name)


@forecast_bp.route("/forecast/date/<date>", methods=["GET"])
def get_date(date):
    return fetch_by_date(date)
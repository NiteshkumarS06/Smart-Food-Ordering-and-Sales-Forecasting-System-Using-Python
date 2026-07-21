from flask import Blueprint, request, jsonify
from service.order_service import create_order

order_bp = Blueprint("order", __name__)

@order_bp.route("/order", methods=["POST"])
def place_order():
    data = request.get_json()
    result = create_order(data)
    return jsonify(result)
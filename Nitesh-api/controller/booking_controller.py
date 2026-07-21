from flask import Blueprint, request, jsonify
from service.booking_service import create_booking

booking_bp = Blueprint('booking', __name__)

@booking_bp.route('/book-table', methods=['POST'])
def book_table():
    data = request.get_json()

    return create_booking(data)
from flask import Blueprint, request, jsonify
from service.menu_service import get_menu_service

menu_bp = Blueprint('menu', __name__)

@menu_bp.route('/menu', methods=['GET'])
def get_menu():
    data = get_menu_service()
    return jsonify(data)

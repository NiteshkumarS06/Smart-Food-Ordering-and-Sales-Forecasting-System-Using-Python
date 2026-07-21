from flask import Blueprint, request, jsonify
from service.auth_service import sign_user, login_user

auth_pb = Blueprint('auth', __name__)

@auth_pb.route('/sign-in', methods=['POST'])
def sign_in():
    data = request.get_json()
    return sign_user(data['name'],data['phone'],data['email'],data['password'])

@auth_pb.route('/sign-up', methods=['POST'])
def sign_up():
    data = request.get_json()
    return login_user(data['email'],data['password'])


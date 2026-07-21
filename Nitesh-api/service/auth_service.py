from pyexpat.errors import messages

from repo.user_repo import save_user,find_by_email
from model.user_model import User

from werkzeug.security import generate_password_hash, check_password_hash


def sign_user(name, phone, email, password):
    existing_user = find_by_email(email)

    if existing_user:
        return {"message":"Existing User"}
    hased = generate_password_hash(password)
    user = User(name=name, phone=phone, email=email, password=hased)
    save_user(user)
    return {"message":"User created"}


def login_user(email, password):
    user = find_by_email(email)
    if not user:
        return { "message" : 'User does not exist'}
    if not check_password_hash(user.password, password):
        return { "message" : 'Invalid password'}

    return {"message" : 'Logged in successfully'}

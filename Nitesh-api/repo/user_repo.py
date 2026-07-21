from sqlalchemy.sql.functions import user

from model.user_model import User
from db import db

def find_by_email(email):
    return User.query.filter_by(email=email).first()

def save_user(user):
    db.session.add(user)
    db.session.commit()
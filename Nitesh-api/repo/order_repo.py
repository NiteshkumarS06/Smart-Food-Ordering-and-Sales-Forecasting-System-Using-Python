from model.order_model import Order
from db import db

def save_order(order):
    db.session.add(order)
    db.session.commit()
    return order
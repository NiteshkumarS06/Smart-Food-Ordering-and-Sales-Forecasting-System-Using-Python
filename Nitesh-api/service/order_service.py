from repo.order_repo import save_order
from model.order_model import Order
import random

def create_order(data):

    items = data["items"]

    subtotal = sum(item["price"] * item["quantity"] for item in items)
    tax = round(subtotal * 0.05)
    total = subtotal + tax

    order = Order(
        customer_name=data["name"],
        email=data["email"],
        phone=data["phone"],
        address=data["address"],
        total=total,
        payment_method=data["payment_method"]
    )

    save_order(order)

    return {
        "txn_id": "TXN" + str(random.randint(100000000, 999999999)),
        "name": data["name"],
        "total": total,
        "items": items,
        "payment_method": data["payment_method"]
    }
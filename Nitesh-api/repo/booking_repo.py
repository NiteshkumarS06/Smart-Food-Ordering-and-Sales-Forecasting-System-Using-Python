from model.table_model import TableDetail
from model.booking_model import BookingTable
from db import db


def get_table(table_id):
    return TableDetail.query.filter_by(table_id=table_id).first()


def save_booking(booking):
    db.session.add(booking)
    db.session.commit()


def reserve_table(table):
    table.is_reserved = True
    db.session.commit()
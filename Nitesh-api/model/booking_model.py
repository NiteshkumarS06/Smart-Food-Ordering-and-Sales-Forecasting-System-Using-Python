from db import db

class BookingTable(db.Model):
    __tablename__ = "booking_table"

    booking_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    date = db.Column(db.Date)
    time = db.Column(db.Time)
    guest = db.Column(db.Integer)
    table_id = db.Column(db.Integer)
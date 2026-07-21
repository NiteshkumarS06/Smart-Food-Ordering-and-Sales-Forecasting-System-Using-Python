from db import db

class TableDetail(db.Model):
    __tablename__ = "table_detail"

    table_id = db.Column(db.Integer, primary_key=True)
    total_chairs = db.Column(db.Integer)
    is_reserved = db.Column(db.Boolean, default=False)
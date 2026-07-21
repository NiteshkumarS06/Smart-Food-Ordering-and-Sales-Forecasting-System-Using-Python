from flask import Flask
from flask_cors import CORS
from config import config
from db import db
from controller.auth_controller import auth_pb
from controller.menu_controller import menu_bp
from controller.booking_controller import booking_bp
from controller.forecast_controller import forecast_bp
from controller.order_controller import order_bp

app = Flask(__name__)
app.config.from_object(config)
CORS(app)

db.init_app(app)

with app.app_context():
    db.create_all()

app.register_blueprint(auth_pb, url_prefix="/api")
app.register_blueprint(menu_bp, url_prefix="/api")

app.register_blueprint(booking_bp, url_prefix="/api")
app.register_blueprint(forecast_bp, url_prefix="/api")

app.register_blueprint(order_bp, url_prefix="/api")

if __name__ == "__main__":
    app.run(debug=True)

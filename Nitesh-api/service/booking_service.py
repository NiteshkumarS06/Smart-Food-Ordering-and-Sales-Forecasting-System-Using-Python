from datetime import datetime
from model.booking_model import BookingTable
from repo.booking_repo import get_table,save_booking,reserve_table


def create_booking(data):
    table = get_table(data['table_id'])

    if not table:
        return {"message":"Table does not exist"}
    if table.is_reserved:
        return {"message":"Table is reserved"}

    booking_table = BookingTable(
        date=datetime.strptime(data['date'],'%Y-%m-%d'),
        time=datetime.strptime(data['time'],'%H:%M'),
        guest=data['guest'],
        table_id=data['table_id'],

    )

    save_booking(booking_table)
    reserve_table(table)
    return {"message":"Table created successfully"}
from repo.menu_repo import get_all_menu

def get_menu_service():
    rows = get_all_menu()

    menu_list = []

    for row in rows:
        menu_list.append({
            "id": row[0],
            "name": row[1],
            "description": row[2],
            "price": float(row[3]),
            "type": row[4],
            "image": row[5],
            "tags": row[6].split(",") if row[6] else []
        })

    return menu_list
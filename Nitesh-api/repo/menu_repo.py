from sqlalchemy import text

from db import db

def get_all_menu():
    query = text("""
    SELECT 
        m.id,
        m.name,
        m.description,
        m.price,
        m.type,
        m.image,
        GROUP_CONCAT(t.tag_name) AS tags
    FROM menu m
    LEFT JOIN menu_tags mt ON m.id = mt.menu_id
    LEFT JOIN tags t ON mt.tag_id = t.id
    GROUP BY m.id
    """)

    result = db.session.execute(query)
    rows = result.fetchall()

    return rows
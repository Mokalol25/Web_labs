import yaml
from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app) 

with open('app.yml', 'r') as file:
    config = yaml.safe_load(file)

db_config = config['db']

@app.route('/api/printers', methods=['GET'])
def get_printers():
    try:
        conn = mysql.connector.connect(**db_config)
        cursor = conn.cursor(dictionary=True) 

        printer_type = request.args.get('type')
        brand = request.args.get('brand')

        query = "SELECT * FROM printers WHERE 1=1"
        params = []

        if printer_type:
            query += " AND type = %s"
            params.append(printer_type)
        if brand:
            query += " AND brand = %s"
            params.append(brand)

        cursor.execute(query, tuple(params))
        printers = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(printers)
    
    except Exception as e:
        print("Помилка БД:", e)
        return jsonify({'error': 'Помилка сервера'}), 500

@app.route('/api/orders', methods=['POST'])
def create_order():
    try:
        order_data = request.json 
        
        print("Отримано нове замовлення від React:", order_data)
        
        
        return jsonify({
            "status": "success", 
            "message": "Замовлення успішно створено"
        }), 201

    except Exception as e:
        print("Помилка при створенні замовлення:", e)
        return jsonify({'error': 'Внутрішня помилка сервера'}), 500


if __name__ == '__main__':
    app.run(debug=True, port=5000)
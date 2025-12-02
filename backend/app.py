from flask import Flask, jsonify
from flask_cors import CORS
import logging
import random
import datetime

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)


def random_phone():
    return "09" + "".join(str(random.randint(0, 9)) for _ in range(8))


def random_date(start_year=2024, end_year=2026):
    start = datetime.date(start_year, 1, 1)
    end = datetime.date(end_year, 12, 31)
    delta = end - start
    return (start + datetime.timedelta(days=random.randint(0, delta.days))).isoformat()


def validate_positive(value, name):
    if not isinstance(value, (int, float)) or value < 0:
        logging.warning(f"Valor inválido en {name}: {value}")
        return 0
    return value


@app.route('/api/cliente', methods=['GET'])
def cliente():
    linea = random_phone()
    saldo = round(random.uniform(1, 100), 2)
    fecha = random_date()

    return jsonify({
        "nombre": "Francisco Moreira",
        "linea": linea,
        "plan": "Plan 20GB Plus",
        "renovacion": fecha,
        "saldo": validate_positive(saldo, "saldo")
    }), 200


@app.route('/api/consumo', methods=['GET'])
def consumo_actual():
    logging.info("Solicitud recibida en /api/consumo")

    datos_plan = 5000
    minutos_plan = 120

    datos_consumidos = random.randint(0, datos_plan)
    minutos_consumidos = random.randint(0, minutos_plan)

    return jsonify({
        "datosConsumidos": validate_positive(datos_consumidos, "datosConsumidos"),
        "datosPlan": datos_plan,
        "minutosConsumidos": validate_positive(minutos_consumidos, "minutosConsumidos"),
        "minutosPlan": minutos_plan
    }), 200


@app.route('/api/historial', methods=['GET'])
def historial():
    historial_list = []

    for _ in range(5):
        periodo = random_date()
        datos = random.randint(2000, 5000)
        minutos = random.randint(40, 120)

        historial_list.append({
            "periodo": periodo,
            "datos": validate_positive(datos, "datos"),
            "minutos": validate_positive(minutos, "minutos")
        })

    return jsonify(historial_list), 200


@app.route('/', methods=['GET'])
def health():
    return jsonify({"status": "Backend OK"}), 200


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)

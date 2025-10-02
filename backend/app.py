from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

API_KEY = 'SXbAVOHpuhWILqtB5rIDFshxLN6PrVQAKwhLNBQh'

@app.route('/')
def home():
    #return "Welcome to the NASA Impact Visualizer API!"
    return jsonify({"status": "OK", "message": "Welcome to the NASA Impact Visualizer API!"})

def get_asteroid_data(asteroid_id):
    """
    Fetch asteroid data from NASA's API.
    """

    url = f"https://api.nasa.gov/neo/rest/v1/neo/{asteroid_id}?api_key={API_KEY}"
    response = requests.get(url)
    if response.status_code == 200:
        return jsonify(response.json())
    else:
        return jsonify({"error": "Asteroid not found"}), 404


if __name__ == '__main__':
    app.run(debug=True)
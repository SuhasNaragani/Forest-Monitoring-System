import os
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("GEE_API_KEY")
from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime
import random

app = Flask(__name__)
CORS(app)

# Mock data generators
def generate_ndvi_data(lat, lon):
    """Generate mock NDVI data"""
    return {
        'ndvi': round(random.uniform(0.3, 0.9), 3),
        'latitude': lat,
        'longitude': lon,
        'timestamp': datetime.now().isoformat(),
        'health_status': 'Healthy' if random.random() > 0.3 else 'Moderate'
    }

def generate_temperature_data(lat, lon):
    """Generate mock temperature data"""
    return {
        'temperature': round(random.uniform(20, 35), 2),
        'latitude': lat,
        'longitude': lon,
        'timestamp': datetime.now().isoformat(),
        'unit': 'Celsius'
    }

def generate_deforestation_data(lat, lon):
    """Generate mock deforestation data"""
    return {
        'forest_loss': round(random.uniform(0, 15), 2),
        'forest_gain': round(random.uniform(0, 5), 2),
        'latitude': lat,
        'longitude': lon,
        'year': 2024,
        'alert_level': 'High' if random.random() > 0.7 else 'Low'
    }

# API Routes
@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'running',
        'message': 'EcoWatch Flask API is operational',
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/gee/ndvi', methods=['POST'])
def get_ndvi():
    """Mock NDVI data from Google Earth Engine"""
    data = request.json
    lat = data.get('latitude', 0)
    lon = data.get('longitude', 0)
    
    return jsonify({
        'success': True,
        'data': generate_ndvi_data(lat, lon),
        'source': 'Sentinel-2 (Mock Data)'
    })

@app.route('/api/gee/temperature', methods=['POST'])
def get_temperature():
    """Mock temperature data from MODIS"""
    data = request.json
    lat = data.get('latitude', 0)
    lon = data.get('longitude', 0)
    
    return jsonify({
        'success': True,
        'data': generate_temperature_data(lat, lon),
        'source': 'MODIS LST (Mock Data)'
    })

@app.route('/api/gee/deforestation', methods=['POST'])
def get_deforestation():
    """Mock deforestation data from Hansen dataset"""
    data = request.json
    lat = data.get('latitude', 0)
    lon = data.get('longitude', 0)
    
    return jsonify({
        'success': True,
        'data': generate_deforestation_data(lat, lon),
        'source': 'Hansen Global Forest Change (Mock Data)'
    })

@app.route('/api/forest/stats', methods=['GET'])
def get_forest_stats():
    """Mock forest statistics"""
    return jsonify({
        'total_area_monitored': round(random.uniform(10000, 50000), 2),
        'healthy_forests': round(random.uniform(60, 85), 2),
        'at_risk_areas': round(random.uniform(10, 25), 2),
        'deforested_areas': round(random.uniform(5, 15), 2),
        'active_alerts': random.randint(5, 50),
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/weather', methods=['GET'])
def get_weather():
    """Mock weather data"""
    lat = request.args.get('lat', 0)
    lon = request.args.get('lon', 0)
    
    return jsonify({
        'temperature': round(random.uniform(20, 35), 1),
        'humidity': random.randint(40, 90),
        'wind_speed': round(random.uniform(5, 20), 1),
        'conditions': random.choice(['Clear', 'Cloudy', 'Rainy', 'Partly Cloudy']),
        'latitude': lat,
        'longitude': lon
    })

@app.route('/api/alerts', methods=['GET'])
def get_alerts():
    """Mock deforestation alerts"""
    alerts = []
    for i in range(random.randint(3, 10)):
        alerts.append({
            'id': i + 1,
            'type': random.choice(['Deforestation', 'Fire Risk', 'Illegal Logging']),
            'severity': random.choice(['Low', 'Medium', 'High', 'Critical']),
            'location': f"Region {i+1}",
            'latitude': round(random.uniform(-10, 10), 4),
            'longitude': round(random.uniform(-10, 10), 4),
            'timestamp': datetime.now().isoformat()
        })
    
    return jsonify({
        'success': True,
        'count': len(alerts),
        'alerts': alerts
    })

@app.route('/api/auth/login', methods=['POST'])
def login():
    """Mock login endpoint"""
    data = request.json
    username = data.get('username')
    
    return jsonify({
        'success': True,
        'token': 'mock_jwt_token_' + str(random.randint(1000, 9999)),
        'user': {
            'username': username,
            'role': 'researcher',
            'email': f'{username}@ecowatch.com'
        }
    })

@app.route('/api/auth/register', methods=['POST'])
def register():
    """Mock registration endpoint"""
    data = request.json
    
    return jsonify({
        'success': True,
        'message': 'User registered successfully',
        'user': {
            'username': data.get('username'),
            'email': data.get('email'),
            'role': 'user'
        }
    })

if __name__ == '__main__':
    print("=" * 60)
    print("🌍 EcoWatch Flask API Server")
    print("=" * 60)
    print("Server running on: http://localhost:5000")
    print("API Endpoints:")
    print("  - GET  /api/health")
    print("  - POST /api/gee/ndvi")
    print("  - POST /api/gee/temperature")
    print("  - POST /api/gee/deforestation")
    print("  - GET  /api/forest/stats")
    print("  - GET  /api/weather")
    print("  - GET  /api/alerts")
    print("  - POST /api/auth/login")
    print("  - POST /api/auth/register")
    print("=" * 60)
    app.run(debug=True, port=5000)

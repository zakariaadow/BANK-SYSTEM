import os  # <-- This is missing!
from flask import Flask
from flask_cors import CORS
from config import Config
from extensions import db, migrate
from database import init_db
from seed_admin import seed_admin

# Import models
from models import User, Customer, Account, Transaction, Loan, Branch

# Import routes
from routes.auth import auth_bp
from routes.users import users_bp
from routes.customers import customers_bp
from routes.accounts import accounts_bp
from routes.transactions import transactions_bp
from routes.loans import loans_bp
from routes.branches import branches_bp
from routes.dashboard import dashboard_bp
from routes.reports import reports_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    
    # Enable CORS - Allow all origins for development
    CORS(app, supports_credentials=True, origins=[
        "http://localhost:5173", 
        "http://localhost:5174", 
        "http://127.0.0.1:5173", 
        "http://127.0.0.1:5174"
    ])
    
    # Ensure instance folder exists
    instance_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'instance')
    if not os.path.exists(instance_path):
        os.makedirs(instance_path)
        print(f"Created instance directory: {instance_path}")
    
    # Initialize extensions
    db.init_app(app)
    migrate.init_app(app, db)
    
    # Register blueprints
    app.register_blueprint(auth_bp)
    app.register_blueprint(users_bp)
    app.register_blueprint(customers_bp)
    app.register_blueprint(accounts_bp)
    app.register_blueprint(transactions_bp)
    app.register_blueprint(loans_bp)
    app.register_blueprint(branches_bp)
    app.register_blueprint(dashboard_bp)
    app.register_blueprint(reports_bp)
    
    # Create tables and seed admin
    with app.app_context():
        db.create_all()
        seed_admin()
    
    @app.route('/')
    def index():
        return {
            'message': 'Bank Management System API',
            'version': '1.0.0',
            'database': app.config['SQLALCHEMY_DATABASE_URI'],
            'endpoints': {
                'auth': '/api/auth',
                'users': '/api/users',
                'customers': '/api/customers',
                'accounts': '/api/accounts',
                'transactions': '/api/transactions',
                'loans': '/api/loans',
                'branches': '/api/branches',
                'dashboard': '/api/dashboard',
                'reports': '/api/reports'
            }
        }
    
    return app

if __name__ == '__main__':
    app = create_app()
    print(f"Database URL: {app.config['SQLALCHEMY_DATABASE_URI']}")
    app.run(debug=True, host='0.0.0.0', port=5000)
from models import User
from extensions import db

def seed_admin():
    """Seed admin user if not exists"""
    admin = User.query.filter_by(username='admin').first()
    
    if not admin:
        admin = User(
            username='admin',
            email='admin@bank.com',
            role='admin'
        )
        admin.set_password('admin123')  # Default password
        
        db.session.add(admin)
        db.session.commit()
        print("Admin user created successfully!")
        print("Username: admin")
        print("Password: admin123")
    else:
        print("Admin user already exists")
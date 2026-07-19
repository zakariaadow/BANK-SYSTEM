from extensions import db
from datetime import datetime

class Branch(db.Model):
    __tablename__ = 'branches'
    
    id = db.Column(db.Integer, primary_key=True)
    branch_name = db.Column(db.String(100), nullable=False)
    location = db.Column(db.String(200), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    image = db.Column(db.String(500), nullable=True)  # Add this field
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'branch_name': self.branch_name,
            'location': self.location,
            'phone': self.phone,
            'image': self.image,  # Add this
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
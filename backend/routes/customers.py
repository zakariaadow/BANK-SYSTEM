from flask import Blueprint, request, jsonify
from models import Customer, User
from extensions import db
from utils.auth import login_required, staff_required

customers_bp = Blueprint('customers', __name__, url_prefix='/api/customers')

@customers_bp.route('/', methods=['GET'])
@login_required
def get_customers():
    customers = Customer.query.all()
    return jsonify([customer.to_dict() for customer in customers]), 200

@customers_bp.route('/<int:customer_id>', methods=['GET'])
@login_required
def get_customer(customer_id):
    customer = Customer.query.get_or_404(customer_id)
    return jsonify(customer.to_dict()), 200

@customers_bp.route('/<int:customer_id>', methods=['PUT'])
@staff_required
def update_customer(customer_id):
    customer = Customer.query.get_or_404(customer_id)
    data = request.get_json()
    
    if 'full_name' in data:
        customer.full_name = data['full_name']
    if 'phone' in data:
        customer.phone = data['phone']
    if 'email' in data:
        customer.email = data['email']
    if 'address' in data:
        customer.address = data['address']
    
    db.session.commit()
    
    return jsonify({
        'message': 'Customer updated successfully',
        'customer': customer.to_dict()
    }), 200

@customers_bp.route('/<int:customer_id>', methods=['DELETE'])
@staff_required
def delete_customer(customer_id):
    customer = Customer.query.get_or_404(customer_id)
    
    # Delete associated user as well
    user = User.query.get(customer.user_id)
    
    db.session.delete(customer)
    if user:
        db.session.delete(user)
    
    db.session.commit()
    
    return jsonify({'message': 'Customer deleted successfully'}), 200
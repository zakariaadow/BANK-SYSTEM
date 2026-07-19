from flask import Blueprint, request, jsonify
from models import Account, Customer
from extensions import db
from utils.auth import login_required, staff_required
from utils.helpers import generate_account_number

accounts_bp = Blueprint('accounts', __name__, url_prefix='/api/accounts')

@accounts_bp.route('/', methods=['GET'])
@login_required
def get_accounts():
    accounts = Account.query.all()
    return jsonify([account.to_dict() for account in accounts]), 200

@accounts_bp.route('/<int:account_id>', methods=['GET'])
@login_required
def get_account(account_id):
    account = Account.query.get_or_404(account_id)
    return jsonify(account.to_dict()), 200

@accounts_bp.route('/', methods=['POST'])
@staff_required
def create_account():
    data = request.get_json()
    
    required_fields = ['customer_id', 'account_type']
    for field in required_fields:
        if not data.get(field):
            return jsonify({'error': f'{field} is required'}), 400
    
    customer = Customer.query.get(data['customer_id'])
    if not customer:
        return jsonify({'error': 'Customer not found'}), 404
    
    account = Account(
        customer_id=data['customer_id'],
        account_number=generate_account_number(),
        account_type=data['account_type'],
        balance=data.get('balance', 0.0),
        status='active'
    )
    
    db.session.add(account)
    db.session.commit()
    
    return jsonify({
        'message': 'Account created successfully',
        'account': account.to_dict()
    }), 201

@accounts_bp.route('/<int:account_id>', methods=['PUT'])
@staff_required
def update_account(account_id):
    account = Account.query.get_or_404(account_id)
    data = request.get_json()
    
    if 'account_type' in data:
        account.account_type = data['account_type']
    if 'status' in data and data['status'] in ['active', 'frozen', 'closed']:
        account.status = data['status']
    
    db.session.commit()
    
    return jsonify({
        'message': 'Account updated successfully',
        'account': account.to_dict()
    }), 200

@accounts_bp.route('/<int:account_id>', methods=['DELETE'])
@staff_required
def close_account(account_id):
    account = Account.query.get_or_404(account_id)
    
    if account.balance > 0:
        return jsonify({'error': 'Cannot close account with balance'}), 400
    
    account.status = 'closed'
    db.session.commit()
    
    return jsonify({'message': 'Account closed successfully'}), 200
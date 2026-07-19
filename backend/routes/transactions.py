from flask import Blueprint, request, jsonify, session
from models import Account, Transaction, User, Customer
from extensions import db
from utils.auth import login_required
from utils.validators import validate_amount  # <-- Add this import!

transactions_bp = Blueprint('transactions', __name__, url_prefix='/api/transactions')

@transactions_bp.route('/', methods=['GET'])
@login_required
def get_transactions():
    account_id = request.args.get('account_id')
    
    if account_id:
        transactions = Transaction.query.filter_by(account_id=account_id).all()
    else:
        transactions = Transaction.query.all()
    
    return jsonify([t.to_dict() for t in transactions]), 200

@transactions_bp.route('/deposit', methods=['POST'])
@login_required
def deposit():
    data = request.get_json()
    
    if not data.get('account_id') or not data.get('amount'):
        return jsonify({'error': 'account_id and amount required'}), 400
    
    if not validate_amount(data['amount']):
        return jsonify({'error': 'Invalid amount'}), 400
    
    account = Account.query.get(data['account_id'])
    if not account:
        return jsonify({'error': 'Account not found'}), 404
    
    # Check if user owns this account (for customers)
    user_id = session.get('user_id')
    user = User.query.get(user_id)
    if user.role == 'customer':
        customer = Customer.query.filter_by(user_id=user_id).first()
        if not customer or customer.id != account.customer_id:
            return jsonify({'error': 'You can only deposit to your own accounts'}), 403
    
    amount = float(data['amount'])
    account.balance += amount
    
    transaction = Transaction(
        account_id=account.id,
        transaction_type='deposit',
        amount=amount,
        description=data.get('description', 'Deposit transaction')
    )
    
    db.session.add(transaction)
    db.session.commit()
    
    return jsonify({
        'message': 'Deposit successful',
        'transaction': transaction.to_dict(),
        'new_balance': account.balance
    }), 200

@transactions_bp.route('/withdraw', methods=['POST'])
@login_required
def withdraw():
    data = request.get_json()
    
    if not data.get('account_id') or not data.get('amount'):
        return jsonify({'error': 'account_id and amount required'}), 400
    
    if not validate_amount(data['amount']):
        return jsonify({'error': 'Invalid amount'}), 400
    
    account = Account.query.get(data['account_id'])
    if not account:
        return jsonify({'error': 'Account not found'}), 404
    
    # Check if user owns this account (for customers)
    user_id = session.get('user_id')
    user = User.query.get(user_id)
    if user.role == 'customer':
        customer = Customer.query.filter_by(user_id=user_id).first()
        if not customer or customer.id != account.customer_id:
            return jsonify({'error': 'You can only withdraw from your own accounts'}), 403
    
    amount = float(data['amount'])
    if account.balance < amount:
        return jsonify({'error': 'Insufficient balance'}), 400
    
    account.balance -= amount
    
    transaction = Transaction(
        account_id=account.id,
        transaction_type='withdraw',
        amount=amount,
        description=data.get('description', 'Withdrawal transaction')
    )
    
    db.session.add(transaction)
    db.session.commit()
    
    return jsonify({
        'message': 'Withdrawal successful',
        'transaction': transaction.to_dict(),
        'new_balance': account.balance
    }), 200

@transactions_bp.route('/transfer', methods=['POST'])
@login_required
def transfer():
    data = request.get_json()
    
    required_fields = ['from_account', 'to_account', 'amount']
    for field in required_fields:
        if not data.get(field):
            return jsonify({'error': f'{field} is required'}), 400
    
    if not validate_amount(data['amount']):
        return jsonify({'error': 'Invalid amount'}), 400
    
    from_account = Account.query.get(data['from_account'])
    to_account = Account.query.get(data['to_account'])
    
    if not from_account or not to_account:
        return jsonify({'error': 'Account not found'}), 404
    
    # Check if user owns the from_account (for customers)
    user_id = session.get('user_id')
    user = User.query.get(user_id)
    if user.role == 'customer':
        customer = Customer.query.filter_by(user_id=user_id).first()
        if not customer or customer.id != from_account.customer_id:
            return jsonify({'error': 'You can only transfer from your own accounts'}), 403
    
    amount = float(data['amount'])
    if from_account.balance < amount:
        return jsonify({'error': 'Insufficient balance'}), 400
    
    # Perform transfer
    from_account.balance -= amount
    to_account.balance += amount
    
    # Create transaction records
    transaction1 = Transaction(
        account_id=from_account.id,
        transaction_type='transfer',
        amount=amount,
        description=f"Transfer to {to_account.account_number}: {data.get('description', '')}"
    )
    
    transaction2 = Transaction(
        account_id=to_account.id,
        transaction_type='transfer',
        amount=amount,
        description=f"Transfer from {from_account.account_number}: {data.get('description', '')}"
    )
    
    db.session.add(transaction1)
    db.session.add(transaction2)
    db.session.commit()
    
    return jsonify({
        'message': 'Transfer successful',
        'from_balance': from_account.balance,
        'to_balance': to_account.balance,
        'transaction': transaction1.to_dict()
    }), 200
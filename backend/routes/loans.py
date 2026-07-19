from flask import Blueprint, request, jsonify
from models import Loan, Customer
from extensions import db
from utils.auth import login_required, staff_required

loans_bp = Blueprint('loans', __name__, url_prefix='/api/loans')

@loans_bp.route('/', methods=['GET'])
@login_required
def get_loans():
    loans = Loan.query.all()
    return jsonify([loan.to_dict() for loan in loans]), 200

@loans_bp.route('/<int:loan_id>', methods=['GET'])
@login_required
def get_loan(loan_id):
    loan = Loan.query.get_or_404(loan_id)
    return jsonify(loan.to_dict()), 200

@loans_bp.route('/', methods=['POST'])
@login_required
def apply_loan():
    data = request.get_json()
    
    required_fields = ['customer_id', 'amount', 'interest_rate', 'duration']
    for field in required_fields:
        if not data.get(field):
            return jsonify({'error': f'{field} is required'}), 400
    
    customer = Customer.query.get(data['customer_id'])
    if not customer:
        return jsonify({'error': 'Customer not found'}), 404
    
    loan = Loan(
        customer_id=data['customer_id'],
        amount=float(data['amount']),
        interest_rate=float(data['interest_rate']),
        duration=int(data['duration']),
        status='pending'
    )
    
    db.session.add(loan)
    db.session.commit()
    
    return jsonify({
        'message': 'Loan application submitted',
        'loan': loan.to_dict()
    }), 201

@loans_bp.route('/<int:loan_id>/approve', methods=['PUT'])
@staff_required
def approve_loan(loan_id):
    loan = Loan.query.get_or_404(loan_id)
    
    if loan.status != 'pending':
        return jsonify({'error': f'Loan is already {loan.status}'}), 400
    
    loan.status = 'approved'
    db.session.commit()
    
    return jsonify({
        'message': 'Loan approved successfully',
        'loan': loan.to_dict()
    }), 200

@loans_bp.route('/<int:loan_id>/reject', methods=['PUT'])
@staff_required
def reject_loan(loan_id):
    loan = Loan.query.get_or_404(loan_id)
    
    if loan.status != 'pending':
        return jsonify({'error': f'Loan is already {loan.status}'}), 400
    
    loan.status = 'rejected'
    db.session.commit()
    
    return jsonify({
        'message': 'Loan rejected',
        'loan': loan.to_dict()
    }), 200

@loans_bp.route('/<int:loan_id>', methods=['DELETE'])
@staff_required
def delete_loan(loan_id):
    loan = Loan.query.get_or_404(loan_id)
    
    db.session.delete(loan)
    db.session.commit()
    
    return jsonify({'message': 'Loan deleted successfully'}), 200
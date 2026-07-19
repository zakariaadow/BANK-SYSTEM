from flask import Blueprint, jsonify, request
from models import Customer, Account, Transaction, Loan
from extensions import db
from utils.auth import login_required, staff_required
from datetime import datetime, timedelta

reports_bp = Blueprint('reports', __name__, url_prefix='/api/reports')

@reports_bp.route('/customers', methods=['GET'])
@staff_required
def customer_report():
    # Get customer statistics
    total_customers = Customer.query.count()
    
    # Customers with accounts
    customers_with_accounts = db.session.query(
        Customer
    ).join(Account).distinct().count()
    
    # Top customers by balance
    top_customers = db.session.query(
        Customer,
        db.func.sum(Account.balance).label('total_balance')
    ).join(Account).group_by(
        Customer.id
    ).order_by(
        db.func.sum(Account.balance).desc()
    ).limit(10).all()
    
    return jsonify({
        'total_customers': total_customers,
        'customers_with_accounts': customers_with_accounts,
        'top_customers': [
            {
                'customer': customer.to_dict(),
                'total_balance': float(total_balance)
            }
            for customer, total_balance in top_customers
        ]
    }), 200

@reports_bp.route('/transactions', methods=['GET'])
@staff_required
def transaction_report():
    # Get date range
    days = request.args.get('days', default=30, type=int)
    start_date = datetime.utcnow() - timedelta(days=days)
    
    # Total transactions
    total_transactions = Transaction.query.filter(
        Transaction.created_at >= start_date
    ).count()
    
    # Total volume
    total_volume = db.session.query(
        db.func.sum(Transaction.amount)
    ).filter(
        Transaction.created_at >= start_date
    ).scalar() or 0
    
    # Transaction by type
    by_type = db.session.query(
        Transaction.transaction_type,
        db.func.count(Transaction.id).label('count'),
        db.func.sum(Transaction.amount).label('total')
    ).filter(
        Transaction.created_at >= start_date
    ).group_by(Transaction.transaction_type).all()
    
    return jsonify({
        'period_days': days,
        'total_transactions': total_transactions,
        'total_volume': float(total_volume),
        'by_type': [
            {
                'type': record.transaction_type,
                'count': record.count,
                'total': float(record.total or 0)
            }
            for record in by_type
        ]
    }), 200

@reports_bp.route('/loans', methods=['GET'])
@staff_required
def loan_report():
    total_loans = Loan.query.count()
    pending_loans = Loan.query.filter_by(status='pending').count()
    approved_loans = Loan.query.filter_by(status='approved').count()
    rejected_loans = Loan.query.filter_by(status='rejected').count()
    
    total_amount = db.session.query(db.func.sum(Loan.amount)).scalar() or 0
    
    return jsonify({
        'total_loans': total_loans,
        'pending': pending_loans,
        'approved': approved_loans,
        'rejected': rejected_loans,
        'total_amount': float(total_amount)
    }), 200
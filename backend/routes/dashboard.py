from flask import Blueprint, jsonify
from models import User, Customer, Account, Transaction, Loan
from extensions import db
from utils.auth import login_required
from datetime import datetime, timedelta

dashboard_bp = Blueprint('dashboard', __name__, url_prefix='/api/dashboard')

@dashboard_bp.route('/stats', methods=['GET'])
@login_required
def get_stats():
    total_users = User.query.count()
    total_customers = Customer.query.count()
    total_accounts = Account.query.count()
    total_loans = Loan.query.count()
    
    # Calculate total balance
    total_balance = db.session.query(db.func.sum(Account.balance)).scalar() or 0
    
    # Recent transactions (last 10)
    recent_transactions = Transaction.query.order_by(
        Transaction.created_at.desc()
    ).limit(10).all()
    
    # Pending loans
    pending_loans = Loan.query.filter_by(status='pending').count()
    
    return jsonify({
        'total_users': total_users,
        'total_customers': total_customers,
        'total_accounts': total_accounts,
        'total_loans': total_loans,
        'total_balance': float(total_balance),
        'pending_loans': pending_loans,
        'recent_transactions': [t.to_dict() for t in recent_transactions]
    }), 200

@dashboard_bp.route('/activity', methods=['GET'])
@login_required
def get_activity():
    # Last 7 days activity
    seven_days_ago = datetime.utcnow() - timedelta(days=7)
    
    daily_transactions = db.session.query(
        db.func.date(Transaction.created_at).label('date'),
        db.func.count(Transaction.id).label('count'),
        db.func.sum(Transaction.amount).label('total')
    ).filter(
        Transaction.created_at >= seven_days_ago
    ).group_by(
        db.func.date(Transaction.created_at)
    ).all()
    
    return jsonify({
        'daily_transactions': [
            {
                'date': str(record.date),
                'count': record.count,
                'total': float(record.total or 0)
            }
            for record in daily_transactions
        ]
    }), 200
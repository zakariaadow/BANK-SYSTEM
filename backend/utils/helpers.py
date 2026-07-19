import random
import string
from datetime import datetime

def generate_account_number():
    """Generate a unique account number"""
    prefix = 'ACC'
    random_digits = ''.join(random.choices(string.digits, k=10))
    return f"{prefix}{random_digits}"

def format_currency(amount):
    """Format amount as currency"""
    return f"${amount:,.2f}"

def get_current_timestamp():
    """Get current timestamp as string"""
    return datetime.utcnow().isoformat()
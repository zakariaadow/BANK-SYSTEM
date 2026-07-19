import re

def validate_email(email):
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

def validate_phone(phone):
    pattern = r'^\+?[0-9]{10,15}$'
    return re.match(pattern, phone) is not None

def validate_national_id(national_id):
    # Basic validation - can be customized based on country
    return len(str(national_id)) >= 6

def validate_amount(amount):
    try:
        amount = float(amount)
        return amount > 0
    except:
        return False
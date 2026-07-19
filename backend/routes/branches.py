from flask import Blueprint, request, jsonify
from models import Branch
from extensions import db
from utils.auth import staff_required, login_required

branches_bp = Blueprint('branches', __name__, url_prefix='/api/branches')

@branches_bp.route('/', methods=['GET'])
@login_required
def get_branches():
    branches = Branch.query.all()
    return jsonify([branch.to_dict() for branch in branches]), 200

@branches_bp.route('/<int:branch_id>', methods=['GET'])
@login_required
def get_branch(branch_id):
    branch = Branch.query.get_or_404(branch_id)
    return jsonify(branch.to_dict()), 200

@branches_bp.route('/', methods=['POST'])
@staff_required
def create_branch():
    data = request.get_json()
    
    required_fields = ['branch_name', 'location', 'phone']
    for field in required_fields:
        if not data.get(field):
            return jsonify({'error': f'{field} is required'}), 400
    
    branch = Branch(
        branch_name=data['branch_name'],
        location=data['location'],
        phone=data['phone']
    )
    
    db.session.add(branch)
    db.session.commit()
    
    return jsonify({
        'message': 'Branch created successfully',
        'branch': branch.to_dict()
    }), 201

@branches_bp.route('/<int:branch_id>', methods=['PUT'])
@staff_required
def update_branch(branch_id):
    branch = Branch.query.get_or_404(branch_id)
    data = request.get_json()
    
    if 'branch_name' in data:
        branch.branch_name = data['branch_name']
    if 'location' in data:
        branch.location = data['location']
    if 'phone' in data:
        branch.phone = data['phone']
    
    db.session.commit()
    
    return jsonify({
        'message': 'Branch updated successfully',
        'branch': branch.to_dict()
    }), 200

@branches_bp.route('/<int:branch_id>', methods=['DELETE'])
@staff_required
def delete_branch(branch_id):
    branch = Branch.query.get_or_404(branch_id)
    
    db.session.delete(branch)
    db.session.commit()
    
    return jsonify({'message': 'Branch deleted successfully'}), 200
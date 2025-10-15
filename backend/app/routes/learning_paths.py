from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models import LearningPath, Module, Enrollment, User, UserRole

learning_paths_bp = Blueprint('learning_paths', __name__)

@learning_paths_bp.route('/', methods=['GET', 'OPTIONS'])
def get_learning_paths():
    if request.method == 'OPTIONS':
        return '', 200
    
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    category = request.args.get('category')
    difficulty = request.args.get('difficulty')
    
    query = LearningPath.query.filter_by(is_approved=True, is_public=True)
    
    if category:
        query = query.filter_by(category=category)
    if difficulty:
        query = query.filter_by(difficulty=difficulty)
    
    learning_paths = query.paginate(
        page=page, per_page=per_page, error_out=False
    )
    
    return jsonify({
        'learning_paths': [{
            'id': lp.id,
            'title': lp.title,
            'description': lp.description,
            'category': lp.category,
            'difficulty': lp.difficulty.value,  # FIX: Use .value to get the string
            'creator_username': lp.creator.username,
            'modules_count': len(lp.modules),
            'enrollments_count': len(lp.enrollments),
            'created_at': lp.created_at.isoformat()
        } for lp in learning_paths.items],
        'total': learning_paths.total,
        'pages': learning_paths.pages,
        'current_page': page
    })

@learning_paths_bp.route('/', methods=['POST', 'OPTIONS'])
@jwt_required()
def create_learning_path():
    if request.method == 'OPTIONS':
        return '', 200
    
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if user.role not in [UserRole.ADMIN, UserRole.CONTRIBUTOR]:
        return jsonify({'message': 'Insufficient permissions'}), 403
    
    data = request.get_json()
    
    learning_path = LearningPath(
        title=data.get('title'),
        description=data.get('description'),
        category=data.get('category'),
        difficulty=data.get('difficulty'),
        creator_id=user_id,
        is_approved=user.role == UserRole.ADMIN
    )
    
    db.session.add(learning_path)
    db.session.commit()
    
    return jsonify({
        'message': 'Learning path created successfully',
        'learning_path': {
            'id': learning_path.id,
            'title': learning_path.title,
            'description': learning_path.description,
            'category': learning_path.category,
            'difficulty': learning_path.difficulty.value,  # FIX: Use .value
            'is_approved': learning_path.is_approved
        }
    }), 201

@learning_paths_bp.route('/<int:path_id>', methods=['GET', 'OPTIONS'])
def get_learning_path(path_id):
    if request.method == 'OPTIONS':
        return '', 200
    
    learning_path = LearningPath.query.get_or_404(path_id)
    
    if not learning_path.is_public and not learning_path.is_approved:
        return jsonify({'message': 'Learning path not found'}), 404
    
    return jsonify({
        'id': learning_path.id,
        'title': learning_path.title,
        'description': learning_path.description,
        'category': learning_path.category,
        'difficulty': learning_path.difficulty.value,  # FIX: Use .value
        'creator_username': learning_path.creator.username,
        'is_approved': learning_path.is_approved,
        'created_at': learning_path.created_at.isoformat(),
        'modules': [{
            'id': module.id,
            'title': module.title,
            'description': module.description,
            'order': module.order,
            'resources_count': len(module.resources),
            'has_quiz': module.quiz is not None
        } for module in learning_path.modules]
    })

@learning_paths_bp.route('/<int:path_id>/enroll', methods=['POST', 'OPTIONS'])
@jwt_required()
def enroll_learning_path(path_id):
    if request.method == 'OPTIONS':
        return '', 200
    
    user_id = get_jwt_identity()
    
    # Check if already enrolled
    existing_enrollment = Enrollment.query.filter_by(
        user_id=user_id, learning_path_id=path_id
    ).first()
    
    if existing_enrollment:
        return jsonify({'message': 'Already enrolled in this learning path'}), 400
    
    enrollment = Enrollment(user_id=user_id, learning_path_id=path_id)
    db.session.add(enrollment)
    db.session.commit()
    
    return jsonify({'message': 'Successfully enrolled in learning path'}), 201

@learning_paths_bp.route('/user/enrolled', methods=['GET', 'OPTIONS'])
@jwt_required()
def get_user_enrolled_paths():
    if request.method == 'OPTIONS':
        return '', 200
    
    user_id = get_jwt_identity()
    
    enrollments = Enrollment.query.filter_by(user_id=user_id).all()
    
    return jsonify({
        'enrolled_paths': [{
            'id': enrollment.learning_path.id,
            'title': enrollment.learning_path.title,
            'description': enrollment.learning_path.description,
            'category': enrollment.learning_path.category,
            'difficulty': enrollment.learning_path.difficulty.value,  # FIX: Use .value
            'progress': enrollment.progress,
            'enrolled_at': enrollment.enrolled_at.isoformat()
        } for enrollment in enrollments]
    })
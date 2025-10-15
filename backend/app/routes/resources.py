from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models import Resource, ResourceType, Rating, Comment, User, UserRole

resources_bp = Blueprint('resources', __name__)

@resources_bp.route('/', methods=['GET'])
def get_resources():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    resource_type = request.args.get('type')
    
    query = Resource.query.filter_by(is_approved=True)
    
    if resource_type:
        query = query.filter_by(resource_type=ResourceType(resource_type))
    
    resources = query.paginate(
        page=page, per_page=per_page, error_out=False
    )
    
    return jsonify({
        'resources': [{
            'id': resource.id,
            'title': resource.title,
            'description': resource.description,
            'url': resource.url,
            'resource_type': resource.resource_type.value,
            'contributor_username': resource.contributor.username,
            'average_rating': calculate_average_rating(resource),
            'ratings_count': len(resource.ratings),
            'created_at': resource.created_at.isoformat()
        } for resource in resources.items],
        'total': resources.total,
        'pages': resources.pages,
        'current_page': page
    })

@resources_bp.route('/', methods=['POST'])
@jwt_required()
def create_resource():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if user.role not in [UserRole.ADMIN, UserRole.CONTRIBUTOR]:
        return jsonify({'message': 'Insufficient permissions'}), 403
    
    data = request.get_json()
    
    resource = Resource(
        title=data.get('title'),
        description=data.get('description'),
        url=data.get('url'),
        resource_type=ResourceType(data.get('resource_type')),
        contributor_id=user_id,
        is_approved=user.role == UserRole.ADMIN
    )
    
    db.session.add(resource)
    db.session.commit()
    
    return jsonify({
        'message': 'Resource created successfully',
        'resource': {
            'id': resource.id,
            'title': resource.title,
            'description': resource.description,
            'url': resource.url,
            'resource_type': resource.resource_type.value,
            'is_approved': resource.is_approved
        }
    }), 201

@resources_bp.route('/<int:resource_id>/rate', methods=['POST'])
@jwt_required()
def rate_resource(resource_id):
    user_id = get_jwt_identity()
    data = request.get_json()
    rating_value = data.get('rating')
    
    if not rating_value or not 1 <= rating_value <= 5:
        return jsonify({'message': 'Rating must be between 1 and 5'}), 400
    
    # Check if user already rated this resource
    existing_rating = Rating.query.filter_by(
        user_id=user_id, resource_id=resource_id
    ).first()
    
    if existing_rating:
        existing_rating.rating = rating_value
    else:
        rating = Rating(
            rating=rating_value,
            user_id=user_id,
            resource_id=resource_id
        )
        db.session.add(rating)
    
    db.session.commit()
    
    return jsonify({'message': 'Resource rated successfully'})

@resources_bp.route('/<int:resource_id>/comment', methods=['POST'])
@jwt_required()
def comment_resource(resource_id):
    user_id = get_jwt_identity()
    data = request.get_json()
    content = data.get('content')
    
    if not content:
        return jsonify({'message': 'Comment content is required'}), 400
    
    comment = Comment(
        content=content,
        user_id=user_id,
        resource_id=resource_id
    )
    
    db.session.add(comment)
    db.session.commit()
    
    return jsonify({
        'message': 'Comment added successfully',
        'comment': {
            'id': comment.id,
            'content': comment.content,
            'user_username': comment.user.username,
            'created_at': comment.created_at.isoformat()
        }
    }), 201

def calculate_average_rating(resource):
    if not resource.ratings:
        return 0
    return sum(rating.rating for rating in resource.ratings) / len(resource.ratings)
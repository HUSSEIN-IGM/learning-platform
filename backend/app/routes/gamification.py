from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models import User, Achievement, UserAchievement, Challenge

gamification_bp = Blueprint('gamification', __name__)

@gamification_bp.route('/leaderboard', methods=['GET'])
def get_leaderboard():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 20, type=int)
    
    users = User.query.order_by(User.points.desc()).paginate(
        page=page, per_page=per_page, error_out=False
    )
    
    return jsonify({
        'leaderboard': [{
            'rank': (page - 1) * per_page + idx + 1,
            'username': user.username,
            'points': user.points,
            'xp': user.xp,
            'level': user.level,
            'badges_count': len(user.achievements)
        } for idx, user in enumerate(users.items)],
        'total': users.total,
        'pages': users.pages,
        'current_page': page
    })

@gamification_bp.route('/achievements', methods=['GET'])
@jwt_required()
def get_user_achievements():
    user_id = get_jwt_identity()
    
    user_achievements = UserAchievement.query.filter_by(user_id=user_id).all()
    
    return jsonify({
        'achievements': [{
            'id': ua.achievement.id,
            'name': ua.achievement.name,
            'description': ua.achievement.description,
            'badge_icon': ua.achievement.badge_icon,
            'points_reward': ua.achievement.points_reward,
            'achieved_at': ua.achieved_at.isoformat()
        } for ua in user_achievements]
    })

@gamification_bp.route('/challenges', methods=['GET'])
def get_challenges():
    challenges = Challenge.query.filter_by(is_active=True).all()
    
    return jsonify({
        'challenges': [{
            'id': challenge.id,
            'title': challenge.title,
            'description': challenge.description,
            'start_date': challenge.start_date.isoformat(),
            'end_date': challenge.end_date.isoformat(),
            'challenge_type': challenge.challenge_type,
            'target_value': challenge.target_value,
            'points_reward': challenge.points_reward,
            'badge_reward': challenge.badge_reward
        } for challenge in challenges]
    })

@gamification_bp.route('/user/stats', methods=['GET'])
@jwt_required()
def get_user_stats():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user:
        return jsonify({'message': 'User not found'}), 404
    
    return jsonify({
        'points': user.points,
        'xp': user.xp,
        'level': user.level,
        'streak': user.streak,
        'achievements_count': len(user.achievements),
        'learning_paths_completed': len([e for e in user.enrollments if e.progress == 100]),
        'resources_shared': len(user.resources)
    })
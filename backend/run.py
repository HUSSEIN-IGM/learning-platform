from app import create_app, db
from app.models import User, Achievement

app = create_app()

def create_default_achievements():
    achievements_data = [
        {
            'name': 'First Steps',
            'description': 'Complete your first module',
            'badge_icon': 'first-steps.png',
            'points_reward': 100,
            'xp_reward': 50,
            'criteria_type': 'modules_completed',
            'criteria_value': 1
        },
        {
            'name': 'Path Master',
            'description': 'Complete 5 learning paths',
            'badge_icon': 'path-master.png',
            'points_reward': 500,
            'xp_reward': 250,
            'criteria_type': 'paths_completed',
            'criteria_value': 5
        },
        {
            'name': 'Knowledge Sharer',
            'description': 'Share 10 resources',
            'badge_icon': 'knowledge-sharer.png',
            'points_reward': 300,
            'xp_reward': 150,
            'criteria_type': 'resources_shared',
            'criteria_value': 10
        }
    ]
    
    for achievement_data in achievements_data:
        if not Achievement.query.filter_by(name=achievement_data['name']).first():
            achievement = Achievement(**achievement_data)
            db.session.add(achievement)
    
    db.session.commit()

# Use app context to ensure the app and db are ready
with app.app_context():
    db.create_all()
    create_default_achievements()

if __name__ == '__main__':
    app.run(debug=True)

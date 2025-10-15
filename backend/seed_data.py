import os
import sys
from datetime import datetime, timedelta
import random

# Add the app directory to the path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app import create_app, db
from app.models import User, LearningPath, Resource, Module, UserRole, ResourceType, DifficultyLevel, Enrollment, Rating

def seed_database():
    app = create_app()
    
    with app.app_context():
        # Clear existing data (in proper order to handle foreign key constraints)
        print("Clearing existing data...")
        Rating.query.delete()
        Enrollment.query.delete()
        Resource.query.delete()
        Module.query.delete()
        LearningPath.query.delete()
        User.query.delete()
        
        # Create users
        print("Creating users...")
        users = [
            User(
                username='admin',
                email='admin@learnplatform.com',
                role=UserRole.ADMIN
            ),
            User(
                username='john_doe',
                email='john@example.com',
                role=UserRole.CONTRIBUTOR
            ),
            User(
                username='jane_smith',
                email='jane@example.com',
                role=UserRole.CONTRIBUTOR
            ),
            User(
                username='alex_wong',
                email='alex@example.com',
                role=UserRole.LEARNER
            )
        ]
        
        # Set passwords
        for user in users:
            user.set_password('password123')
        
        db.session.add_all(users)
        db.session.commit()
        print(f"Created {len(users)} users")
        
        # Create learning paths
        print("Creating learning paths...")
        learning_paths = [
            LearningPath(
                title='Introduction to React',
                description='Learn the basics of React including components, state, and props. Build your first React application from scratch.',
                category='web-development',
                difficulty=DifficultyLevel.BEGINNER,
                creator_id=users[1].id,  # john_doe
                is_approved=True,
                created_at=datetime.utcnow() - timedelta(days=30)
            ),
            LearningPath(
                title='Python for Data Science',
                description='Master Python programming for data analysis, visualization, and machine learning with popular libraries like Pandas, NumPy, and Matplotlib.',
                category='data-science',
                difficulty=DifficultyLevel.INTERMEDIATE,
                creator_id=users[2].id,  # jane_smith
                is_approved=True,
                created_at=datetime.utcnow() - timedelta(days=25)
            ),
            LearningPath(
                title='Full Stack Web Development',
                description='Build complete web applications with frontend and backend technologies including React, Node.js, Express, and MongoDB.',
                category='web-development',
                difficulty=DifficultyLevel.INTERMEDIATE,
                creator_id=users[0].id,  # admin
                is_approved=True,
                created_at=datetime.utcnow() - timedelta(days=20)
            ),
            LearningPath(
                title='Machine Learning Fundamentals',
                description='Understand the core concepts of machine learning and build your first ML models with Python and scikit-learn.',
                category='data-science',
                difficulty=DifficultyLevel.ADVANCED,
                creator_id=users[2].id,  # jane_smith
                is_approved=True,
                created_at=datetime.utcnow() - timedelta(days=15)
            )
        ]
        
        db.session.add_all(learning_paths)
        db.session.commit()
        print(f"Created {len(learning_paths)} learning paths")
        
        # Create modules for each learning path
        print("Creating modules...")
        modules_data = [
            # React course modules
            {'title': 'React Basics', 'description': 'Introduction to React components and JSX', 'order': 1},
            {'title': 'State and Props', 'description': 'Understanding state management and props', 'order': 2},
            {'title': 'Event Handling', 'description': 'Handling user interactions in React', 'order': 3},
            {'title': 'Hooks', 'description': 'Using React hooks for state and effects', 'order': 4},
            {'title': 'Building an App', 'description': 'Create a complete React application', 'order': 5},
            
            # Python Data Science modules
            {'title': 'Python Basics', 'description': 'Python programming fundamentals', 'order': 1},
            {'title': 'NumPy Arrays', 'description': 'Numerical computing with NumPy', 'order': 2},
            {'title': 'Pandas DataFrames', 'description': 'Data manipulation with Pandas', 'order': 3},
            {'title': 'Data Visualization', 'description': 'Creating plots with Matplotlib', 'order': 4},
            {'title': 'Machine Learning Intro', 'description': 'Introduction to ML concepts', 'order': 5},
            
            # Full Stack modules
            {'title': 'React Review', 'description': 'React concepts review', 'order': 1},
            {'title': 'Node.js Basics', 'description': 'Server-side JavaScript with Node.js', 'order': 2},
            {'title': 'Express Framework', 'description': 'Building APIs with Express', 'order': 3},
            {'title': 'MongoDB Database', 'description': 'Working with MongoDB', 'order': 4},
            {'title': 'RESTful APIs', 'description': 'Designing REST APIs', 'order': 5},
            
            # Machine Learning modules
            {'title': 'ML Concepts', 'description': 'Introduction to machine learning', 'order': 1},
            {'title': 'Supervised Learning', 'description': 'Classification and regression', 'order': 2},
            {'title': 'Unsupervised Learning', 'description': 'Clustering and dimensionality reduction', 'order': 3},
            {'title': 'Model Evaluation', 'description': 'Evaluating ML model performance', 'order': 4},
            {'title': 'Real-world Project', 'description': 'Complete ML project', 'order': 5},
        ]
        
        modules = []
        module_index = 0
        modules_per_path = 5
        
        for i, path in enumerate(learning_paths):
            for j in range(modules_per_path):
                if module_index < len(modules_data):
                    module_data = modules_data[module_index]
                    module = Module(
                        title=module_data['title'],
                        description=module_data['description'],
                        order=module_data['order'],
                        learning_path_id=path.id
                    )
                    modules.append(module)
                    module_index += 1
        
        db.session.add_all(modules)
        db.session.commit()
        print(f"Created {len(modules)} modules")
        
        # Create resources
        print("Creating resources...")
        resources = [
            Resource(
                title='React Official Documentation',
                description='Complete documentation for React including guides, API reference, and examples. Essential reading for every React developer.',
                url='https://reactjs.org/docs/getting-started.html',
                resource_type=ResourceType.DOCUMENT,
                contributor_id=users[1].id,
                is_approved=True,
                created_at=datetime.utcnow() - timedelta(days=28)
            ),
            Resource(
                title='Python Crash Course Video Series',
                description='A comprehensive video tutorial series for Python beginners covering all basic concepts with practical examples and exercises.',
                url='https://www.youtube.com/playlist?list=PL-osiE80TeTskrapNbzXhwoFUiLCjGgY7',
                resource_type=ResourceType.VIDEO,
                contributor_id=users[2].id,
                is_approved=True,
                created_at=datetime.utcnow() - timedelta(days=25)
            ),
            Resource(
                title='Data Science Handbook',
                description='Free online book covering data science concepts with practical examples and code snippets. Perfect for beginners and intermediate learners.',
                url='https://jakevdp.github.io/PythonDataScienceHandbook/',
                resource_type=ResourceType.TUTORIAL,
                contributor_id=users[2].id,
                is_approved=True,
                created_at=datetime.utcnow() - timedelta(days=22)
            ),
            Resource(
                title='Web Development Best Practices Guide',
                description='Comprehensive guide to modern web development practices and coding standards. Covers performance, security, and maintainability.',
                url='https://developer.mozilla.org/en-US/docs/Web/Guide',
                resource_type=ResourceType.ARTICLE,
                contributor_id=users[0].id,
                is_approved=True,
                created_at=datetime.utcnow() - timedelta(days=20)
            ),
            Resource(
                title='Node.js API Tutorial',
                description='Step-by-step tutorial on building RESTful APIs with Node.js and Express. Includes authentication and database integration.',
                url='https://example.com/nodejs-api-tutorial',
                resource_type=ResourceType.TUTORIAL,
                contributor_id=users[1].id,
                is_approved=True,
                created_at=datetime.utcnow() - timedelta(days=15)
            ),
            Resource(
                title='Machine Learning Mathematics',
                description='Comprehensive guide to the mathematical foundations of machine learning including linear algebra and calculus.',
                url='https://example.com/ml-mathematics',
                resource_type=ResourceType.ARTICLE,
                contributor_id=users[2].id,
                is_approved=True,
                created_at=datetime.utcnow() - timedelta(days=12)
            )
        ]
        
        db.session.add_all(resources)
        db.session.commit()
        print(f"Created {len(resources)} resources")
        
        # Create some enrollments
        print("Creating enrollments...")
        enrollments = [
            Enrollment(user_id=users[3].id, learning_path_id=learning_paths[0].id, progress=40.0),
            Enrollment(user_id=users[3].id, learning_path_id=learning_paths[1].id, progress=20.0),
            Enrollment(user_id=users[1].id, learning_path_id=learning_paths[2].id, progress=75.0),
            Enrollment(user_id=users[2].id, learning_path_id=learning_paths[3].id, progress=50.0),
        ]
        
        db.session.add_all(enrollments)
        db.session.commit()
        print(f"Created {len(enrollments)} enrollments")
        
        # Create some ratings
        print("Creating ratings...")
        ratings = [
            Rating(user_id=users[3].id, resource_id=resources[0].id, rating=5),
            Rating(user_id=users[3].id, resource_id=resources[1].id, rating=4),
            Rating(user_id=users[1].id, resource_id=resources[2].id, rating=5),
            Rating(user_id=users[2].id, resource_id=resources[3].id, rating=4),
            Rating(user_id=users[0].id, resource_id=resources[4].id, rating=5),
            Rating(user_id=users[3].id, resource_id=resources[5].id, rating=4),
        ]
        
        db.session.add_all(ratings)
        db.session.commit()
        print(f"Created {len(ratings)} ratings")
        
        print("Database seeding completed successfully!")
        print("\nSample Data Created:")
        print(f"- Users: {User.query.count()}")
        print(f"- Learning Paths: {LearningPath.query.count()}")
        print(f"- Modules: {Module.query.count()}")
        print(f"- Resources: {Resource.query.count()}")
        print(f"- Enrollments: {Enrollment.query.count()}")
        print(f"- Ratings: {Rating.query.count()}")

if __name__ == '__main__':
    seed_database()

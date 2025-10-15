from flask import Flask, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager
from flask_cors import CORS
from dotenv import load_dotenv
import os

db = SQLAlchemy()
migrate = Migrate()
bcrypt = Bcrypt()
jwt = JWTManager()

def create_app():
    app = Flask(__name__)
    
    # Load configuration
    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev-secret-key')
    app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'sqlite:///learning_platform.db')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'jwt-secret-key')
    
    # Initialize extensions
    db.init_app(app)
    migrate.init_app(app, db)
    bcrypt.init_app(app)
    jwt.init_app(app)
    
    # Configure CORS properly - REMOVE the @app.after_request below
    CORS(app, 
         origins=["http://localhost:3000"],
         methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
         allow_headers=["Content-Type", "Authorization"],
         supports_credentials=True)
    
    # Register blueprints
    from app.routes.auth import auth_bp
    from app.routes.learning_paths import learning_paths_bp
    from app.routes.resources import resources_bp
    from app.routes.gamification import gamification_bp
    
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(learning_paths_bp, url_prefix='/api/learning-paths')
    app.register_blueprint(resources_bp, url_prefix='/api/resources')
    app.register_blueprint(gamification_bp, url_prefix='/api/gamification')
    
    # Debug route to check tables
    @app.route('/api/debug/tables')
    def debug_tables():
        from app.models import LearningPath, Resource, User
        
        tables_info = {
            'learning_paths_count': LearningPath.query.count(),
            'resources_count': Resource.query.count(),
            'users_count': User.query.count(),
            'tables_exist': True
        }
        
        return jsonify(tables_info)
    
    # REMOVE the @app.after_request decorator and function - it's causing duplicate headers
    
    return app
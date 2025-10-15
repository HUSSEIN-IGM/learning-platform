from app import db, bcrypt
from datetime import datetime
import enum

class UserRole(enum.Enum):
    ADMIN = 'admin'
    CONTRIBUTOR = 'contributor'
    LEARNER = 'learner'

class ResourceType(enum.Enum):
    VIDEO = 'video'
    ARTICLE = 'article'
    TUTORIAL = 'tutorial'
    DOCUMENT = 'document'

class DifficultyLevel(enum.Enum):
    BEGINNER = 'beginner'
    INTERMEDIATE = 'intermediate'
    ADVANCED = 'advanced'

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    role = db.Column(db.Enum(UserRole), default=UserRole.LEARNER)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Gamification fields
    points = db.Column(db.Integer, default=0)
    xp = db.Column(db.Integer, default=0)
    level = db.Column(db.Integer, default=1)
    streak = db.Column(db.Integer, default=0)
    last_active = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    learning_paths = db.relationship('LearningPath', backref='creator', lazy=True)
    resources = db.relationship('Resource', backref='contributor', lazy=True)
    enrollments = db.relationship('Enrollment', backref='user', lazy=True)
    achievements = db.relationship('UserAchievement', backref='user', lazy=True)
    comments = db.relationship('Comment', backref='user', lazy=True)
    ratings = db.relationship('Rating', backref='user', lazy=True)
    
    def set_password(self, password):
        self.password_hash = bcrypt.generate_password_hash(password).decode('utf-8')
    
    def check_password(self, password):
        return bcrypt.check_password_hash(self.password_hash, password)

class LearningPath(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    category = db.Column(db.String(100), nullable=False)
    difficulty = db.Column(db.Enum(DifficultyLevel), nullable=False)  # Updated to use enum
    is_public = db.Column(db.Boolean, default=True)
    is_approved = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Foreign keys
    creator_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    
    # Relationships
    modules = db.relationship('Module', backref='learning_path', lazy=True, cascade='all, delete-orphan')
    enrollments = db.relationship('Enrollment', backref='learning_path', lazy=True)
    comments = db.relationship('Comment', backref='learning_path', lazy=True)

class Module(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    order = db.Column(db.Integer, nullable=False)
    
    # Foreign keys
    learning_path_id = db.Column(db.Integer, db.ForeignKey('learning_path.id'), nullable=False)
    
    # Relationships
    resources = db.relationship('ModuleResource', backref='module', lazy=True, cascade='all, delete-orphan')
    quiz = db.relationship('Quiz', backref='module', uselist=False, cascade='all, delete-orphan')

class Resource(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    url = db.Column(db.String(500), nullable=False)
    resource_type = db.Column(db.Enum(ResourceType), nullable=False)
    is_approved = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Foreign keys
    contributor_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    
    # Relationships
    module_resources = db.relationship('ModuleResource', backref='resource', lazy=True)
    ratings = db.relationship('Rating', backref='resource', lazy=True)
    comments = db.relationship('Comment', backref='resource', lazy=True)

class ModuleResource(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    order = db.Column(db.Integer, nullable=False)
    
    # Foreign keys
    module_id = db.Column(db.Integer, db.ForeignKey('module.id'), nullable=False)
    resource_id = db.Column(db.Integer, db.ForeignKey('resource.id'), nullable=False)

class Quiz(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    
    # Foreign keys
    module_id = db.Column(db.Integer, db.ForeignKey('module.id'), nullable=False)
    
    # Relationships
    questions = db.relationship('Question', backref='quiz', lazy=True, cascade='all, delete-orphan')

class Question(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    question_text = db.Column(db.Text, nullable=False)
    question_type = db.Column(db.String(50), nullable=False)  # multiple_choice, true_false, etc.
    
    # Foreign keys
    quiz_id = db.Column(db.Integer, db.ForeignKey('quiz.id'), nullable=False)
    
    # Relationships
    options = db.relationship('Option', backref='question', lazy=True, cascade='all, delete-orphan')

class Option(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    option_text = db.Column(db.Text, nullable=False)
    is_correct = db.Column(db.Boolean, default=False)
    
    # Foreign keys
    question_id = db.Column(db.Integer, db.ForeignKey('question.id'), nullable=False)

class Enrollment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    progress = db.Column(db.Float, default=0.0)  # Percentage completed
    completed_at = db.Column(db.DateTime)
    enrolled_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Foreign keys
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    learning_path_id = db.Column(db.Integer, db.ForeignKey('learning_path.id'), nullable=False)

class Comment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    content = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Foreign keys
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    learning_path_id = db.Column(db.Integer, db.ForeignKey('learning_path.id'))
    resource_id = db.Column(db.Integer, db.ForeignKey('resource.id'))

class Rating(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    rating = db.Column(db.Integer, nullable=False)  # 1-5
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Foreign keys
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    resource_id = db.Column(db.Integer, db.ForeignKey('resource.id'), nullable=False)

class Achievement(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text)
    badge_icon = db.Column(db.String(200))
    points_reward = db.Column(db.Integer, default=0)
    xp_reward = db.Column(db.Integer, default=0)
    criteria_type = db.Column(db.String(50), nullable=False)  # 'modules_completed', 'resources_shared', etc.
    criteria_value = db.Column(db.Integer, nullable=False)

class UserAchievement(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    achieved_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Foreign keys
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    achievement_id = db.Column(db.Integer, db.ForeignKey('achievement.id'), nullable=False)
    
    # Relationship
    achievement = db.relationship('Achievement', backref='user_achievements')

class Challenge(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    start_date = db.Column(db.DateTime, nullable=False)
    end_date = db.Column(db.DateTime, nullable=False)
    is_active = db.Column(db.Boolean, default=True)
    challenge_type = db.Column(db.String(50), nullable=False)  # 'learning_path', 'resource_contribution', etc.
    target_value = db.Column(db.Integer, nullable=False)
    points_reward = db.Column(db.Integer, default=0)
    badge_reward = db.Column(db.String(100))

    # Relationships
    participants = db.relationship('ChallengeParticipant', backref='challenge', lazy=True)

class ChallengeParticipant(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    progress = db.Column(db.Integer, default=0)
    completed = db.Column(db.Boolean, default=False)
    completed_at = db.Column(db.DateTime)
    joined_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Foreign keys
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    challenge_id = db.Column(db.Integer, db.ForeignKey('challenge.id'), nullable=False)
    
    # Relationship
    user = db.relationship('User', backref='challenge_participations')
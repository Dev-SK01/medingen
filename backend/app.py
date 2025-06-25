# requirements.txt
# Flask==2.3.2
# Flask-SQLAlchemy==3.0.3
# PyMySQL==1.0.2
# Flask-CORS==3.0.10
# PyJWT==2.8.0
# Werkzeug==2.3.7 # Explicitly add Werkzeug for password hashing


from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import jwt
import datetime
from werkzeug.security import generate_password_hash, check_password_hash
import os

app = Flask(__name__)
CORS(app) # Enable CORS for all routes

# Database Configuration
# Replace with your MySQL connection details
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:password@localhost/medingen_db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY', 'your_jwt_secret_key') # Use environment variable for production

db = SQLAlchemy(app)

# Database Models
class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(255), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)

    def set_password(self, password):
        self.password = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password, password)

class Product(db.Model):
    __tablename__ = 'products'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(255), nullable=False)
    category = db.Column(db.String(255))
    price = db.Column(db.Numeric(10, 2))
    image_url = db.Column(db.String(255))
    type = db.Column(db.Enum('main', 'common'), default='common', nullable=False)
    about_product = db.Column(db.Text)
    uses_of_product = db.Column(db.Text)
    how_to_use = db.Column(db.Text)
    how_it_works = db.Column(db.Text)
    side_effects = db.Column(db.Text)
    drug_interactions = db.Column(db.Text)
    safety_advice = db.Column(db.Text)
    expert_advice = db.Column(db.Text)
    faq = db.Column(db.Text)

    salt_content = db.relationship('SaltContent', backref='product', lazy=True)
    reviews = db.relationship('Review', backref='product', lazy=True)

class SaltContent(db.Model):
    __tablename__ = 'salt_content'
    id = db.Column(db.Integer, primary_key=True)
    product_id = db.Column(db.Integer, db.ForeignKey('products.id', ondelete='CASCADE'))
    salt_name = db.Column(db.String(255), nullable=False)
    composition = db.Column(db.String(255))
    packaging = db.Column(db.String(255))
    price = db.Column(db.Numeric(10, 2))
    manufacturer = db.Column(db.String(255))

class Review(db.Model):
    __tablename__ = 'reviews'
    id = db.Column(db.Integer, primary_key=True)
    product_id = db.Column(db.Integer, db.ForeignKey('products.id', ondelete='CASCADE'))
    rating = db.Column(db.Integer)
    comment = db.Column(db.Text)
    author = db.Column(db.String(255))
    created_at = db.Column(db.TIMESTAMP, default=datetime.datetime.now)

# Helper function for JWT token creation
def generate_token(user_id):
    payload = {
        'user_id': user_id,
        'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=1) # Token expires in 1 hour
    }
    return jwt.encode(payload, app.config['JWT_SECRET_KEY'], algorithm='HS256')

# Middleware for JWT authentication
def jwt_required(f):
    def decorated(*args, **kwargs):
        token = None
        if 'x-access-token' in request.headers:
            token = request.headers['x-access-token']
        if not token:
            return jsonify({'message': 'Token is missing!'}), 401
        try:
            data = jwt.decode(token, app.config['JWT_SECRET_KEY'], algorithms=['HS256'])
            current_user = User.query.filter_by(id=data['user_id']).first()
        except jwt.ExpiredSignatureError:
            return jsonify({'message': 'Token has expired!'}), 401
        except jwt.InvalidTokenError:
            return jsonify({'message': 'Token is invalid!'}), 401
        return f(current_user, *args, **kwargs)
    decorated.__name__ = f.__name__ # Preserve original function name
    return decorated

# API Endpoints

@app.route('/api/login', methods=['POST'])
def login():
    """
    Handles user login and provides a JWT token upon successful authentication.
    Requires 'username' and 'password' in the request body.
    """
    auth = request.json
    if not auth or not auth.get('username') or not auth.get('password'):
        return jsonify({'message': 'Could not verify', 'WWW-Authenticate': 'Basic realm="Login required!"'}), 401

    user = User.query.filter_by(username=auth['username']).first()

    if not user or not user.check_password(auth['password']):
        return jsonify({'message': 'Could not verify', 'WWW-Authenticate': 'Basic realm="Login required!"'}), 401

    token = generate_token(user.id)
    return jsonify({'token': token})

@app.route('/api/products', methods=['GET'])
@jwt_required
def get_products(current_user):
    """
    Retrieves a list of all products.
    Requires a valid JWT token.
    """
    products = Product.query.all()
    output = []
    for product in products:
        product_data = {
            'id': product.id,
            'name': product.name,
            'category': product.category,
            'price': str(product.price), # Convert Decimal to string for JSON
            'image_url': product.image_url,
            'type': product.type,
            'about_product': product.about_product,
            'uses_of_product': product.uses_of_product,
            'how_to_use': product.how_to_use,
            'how_it_works': product.how_it_works,
            'side_effects': product.side_effects,
            'drug_interactions': product.drug_interactions,
            'safety_advice': product.safety_advice,
            'expert_advice': product.expert_advice,
            'faq': product.faq
        }
        output.append(product_data)
    return jsonify(output)

@app.route('/api/products/<int:product_id>', methods=['GET'])
@jwt_required
def get_product_details(current_user, product_id):
    """
    Retrieves details for a specific product by ID.
    Requires a valid JWT token.
    """
    product = Product.query.get_or_404(product_id)
    product_data = {
        'id': product.id,
        'name': product.name,
        'category': product.category,
        'price': str(product.price),
        'image_url': product.image_url,
        'type': product.type,
        'about_product': product.about_product,
        'uses_of_product': product.uses_of_product,
        'how_to_use': product.how_to_use,
        'how_it_works': product.how_it_works,
        'side_effects': product.side_effects,
        'drug_interactions': product.drug_interactions,
        'safety_advice': product.safety_advice,
        'expert_advice': product.expert_advice,
        'faq': product.faq
    }
    return jsonify(product_data)

@app.route('/api/salt_content/<int:product_id>', methods=['GET'])
@jwt_required
def get_salt_content(current_user, product_id):
    """
    Retrieves salt content details for a specific product.
    Requires a valid JWT token.
    """
    salt_contents = SaltContent.query.filter_by(product_id=product_id).all()
    output = []
    for sc in salt_contents:
        salt_data = {
            'id': sc.id,
            'product_id': sc.product_id,
            'salt_name': sc.salt_name,
            'composition': sc.composition,
            'packaging': sc.packaging,
            'price': str(sc.price),
            'manufacturer': sc.manufacturer
        }
        output.append(salt_data)
    return jsonify(output)

@app.route('/api/reviews/<int:product_id>', methods=['GET'])
@jwt_required
def get_reviews(current_user, product_id):
    """
    Retrieves reviews for a specific product.
    Requires a valid JWT token.
    """
    reviews = Review.query.filter_by(product_id=product_id).all()
    output = []
    for review in reviews:
        review_data = {
            'id': review.id,
            'product_id': review.product_id,
            'rating': review.rating,
            'comment': review.comment,
            'author': review.author,
            'created_at': review.created_at.strftime('%Y-%m-%d %H:%M:%S')
        }
        output.append(review_data)
    return jsonify(output)

@app.route('/api/descriptions/<int:product_id>', methods=['GET'])
@jwt_required
def get_descriptions(current_user, product_id):
    """
    Retrieves all descriptive fields for a specific product.
    This endpoint essentially returns a subset of the product details.
    Requires a valid JWT token.
    """
    product = Product.query.get_or_404(product_id)
    description_data = {
        'id': product.id,
        'name': product.name,
        'about_product': product.about_product,
        'uses_of_product': product.uses_of_product,
        'how_to_use': product.how_to_use,
        'how_it_works': product.how_it_works,
        'side_effects': product.side_effects,
        'drug_interactions': product.drug_interactions,
        'safety_advice': product.safety_advice,
        'expert_advice': product.expert_advice,
        'faq': product.faq
    }
    return jsonify(description_data)


# Run the Flask app
if __name__ == '__main__':
    # Initialize the database and create tables if they don't exist
    with app.app_context():
        db.create_all()
        # Create a dummy user if not exists for testing
        if not User.query.filter_by(username='user').first():
            new_user = User(username='user')
            new_user.set_password('password') # The password will be hashed
            db.session.add(new_user)
            db.session.commit()
            print("Dummy user 'user' with password 'password' created.")
    app.run(debug=True, host='0.0.0.0', port=5000)


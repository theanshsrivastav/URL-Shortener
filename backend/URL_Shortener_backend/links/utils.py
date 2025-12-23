import string
import random
from .models import Link


def generate_short_code(length=6):
    """
    Generate a unique 6-character alphanumeric short code.
    Uses uppercase, lowercase letters and digits.
    Checks for uniqueness in the database.
    
    Args:
        length (int): Length of the short code (default: 6)
    
    Returns:
        str: A unique short code
    """
    characters = string.ascii_letters + string.digits  # a-z, A-Z, 0-9
    
    # Try to generate a unique code (max 10 attempts)
    for _ in range(10):
        short_code = ''.join(random.choices(characters, k=length))
        
        # Check if code already exists
        if not Link.objects.filter(short_code=short_code).exists():
            return short_code
    
    # If we couldn't generate a unique code, increase length
    return generate_short_code(length + 1)


def validate_custom_alias(alias):
    """
    Validate custom alias:
    - Only alphanumeric and hyphens
    - 3-20 characters
    - Not already taken
    
    Args:
        alias (str): Custom alias to validate
    
    Returns:
        tuple: (is_valid, error_message)
    """
    if not alias:
        return False, "Alias cannot be empty"
    
    if len(alias) < 3 or len(alias) > 20:
        return False, "Alias must be between 3 and 20 characters"
    
    # Allow only alphanumeric and hyphens
    allowed_chars = set(string.ascii_letters + string.digits + '-')
    if not all(c in allowed_chars for c in alias):
        return False, "Alias can only contain letters, numbers, and hyphens"
    
    # Check if already exists
    if Link.objects.filter(short_code=alias).exists():
        return False, "This alias is already taken"
    
    return True, None